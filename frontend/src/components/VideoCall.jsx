import { useState, useRef, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';

const ICE_SERVERS = {
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' },
  ],
};

const VideoCall = ({
  socket,
  currentUserId,
  remoteUserId,
  remoteUserName,
  isIncoming,
  incomingOffer,
  callType = 'video',
  callLogId: initialCallLogId,
  onClose,
}) => {
  const [callState, setCallState] = useState(isIncoming ? 'ringing' : 'calling');
  const [isMuted, setIsMuted] = useState(false);
  const [isCameraOff, setIsCameraOff] = useState(callType === 'voice');
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const isVoiceOnly = callType === 'voice';

  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const peerConnectionRef = useRef(null);
  const localStreamRef = useRef(null);
  const screenStreamRef = useRef(null);
  const timerRef = useRef(null);
  const callLogIdRef = useRef(initialCallLogId || null);

  const cleanup = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach((track) => track.stop());
      localStreamRef.current = null;
    }
    if (screenStreamRef.current) {
      screenStreamRef.current.getTracks().forEach((track) => track.stop());
      screenStreamRef.current = null;
    }
    if (peerConnectionRef.current) {
      peerConnectionRef.current.close();
      peerConnectionRef.current = null;
    }
    if (localVideoRef.current) localVideoRef.current.srcObject = null;
    if (remoteVideoRef.current) remoteVideoRef.current.srcObject = null;
  }, []);

  const startTimer = useCallback(() => {
    timerRef.current = setInterval(() => {
      setCallDuration((prev) => prev + 1);
    }, 1000);
  }, []);

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const createPeerConnection = useCallback(() => {
    const pc = new RTCPeerConnection(ICE_SERVERS);

    pc.onicecandidate = (event) => {
      if (event.candidate && socket) {
        socket.emit('iceCandidate', { to: remoteUserId, candidate: event.candidate });
      }
    };

    pc.ontrack = (event) => {
      if (remoteVideoRef.current) {
        remoteVideoRef.current.srcObject = event.streams[0];
      }
    };

    pc.onconnectionstatechange = () => {
      if (pc.connectionState === 'disconnected' || pc.connectionState === 'failed') {
        handleEndCall();
      }
    };

    peerConnectionRef.current = pc;
    return pc;
  }, [socket, remoteUserId]);

  const initiateCall = useCallback(async () => {
    try {
      const constraints = isVoiceOnly
        ? { video: false, audio: true }
        : { video: true, audio: true };

      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      localStreamRef.current = stream;
      if (localVideoRef.current && !isVoiceOnly) localVideoRef.current.srcObject = stream;

      const pc = createPeerConnection();
      stream.getTracks().forEach((track) => pc.addTrack(track, stream));

      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);

      socket.emit('callUser', {
        to: remoteUserId,
        offer: pc.localDescription,
        callerName: undefined,
        callType,
      });
    } catch (error) {
      console.error('Failed to start call:', error);
      toast.error(isVoiceOnly ? 'Microphone access denied' : 'Camera/Microphone access denied');
      handleEndCall();
    }
  }, [socket, remoteUserId, createPeerConnection, isVoiceOnly, callType]);

  const acceptCall = useCallback(async () => {
    try {
      setCallState('connected');
      const constraints = isVoiceOnly
        ? { video: false, audio: true }
        : { video: true, audio: true };

      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      localStreamRef.current = stream;
      if (localVideoRef.current && !isVoiceOnly) localVideoRef.current.srcObject = stream;

      const pc = createPeerConnection();
      stream.getTracks().forEach((track) => pc.addTrack(track, stream));

      await pc.setRemoteDescription(new RTCSessionDescription(incomingOffer));
      const answer = await pc.createAnswer();
      await pc.setLocalDescription(answer);

      socket.emit('callAccepted', { to: remoteUserId, answer: pc.localDescription, callLogId: callLogIdRef.current });
      startTimer();
    } catch (error) {
      console.error('Failed to accept call:', error);
      handleEndCall();
    }
  }, [socket, remoteUserId, incomingOffer, createPeerConnection, startTimer, isVoiceOnly]);

  const rejectCall = useCallback(() => {
    socket.emit('callRejected', { to: remoteUserId, reason: 'Call rejected', callLogId: callLogIdRef.current });
    cleanup();
    onClose();
  }, [socket, remoteUserId, cleanup, onClose]);

  const handleEndCall = useCallback(() => {
    socket.emit('endCall', { to: remoteUserId, callLogId: callLogIdRef.current, duration: callDuration });
    setCallState('ended');
    cleanup();
    onClose();
  }, [socket, remoteUserId, cleanup, onClose, callDuration]);

  const toggleMute = () => {
    if (localStreamRef.current) {
      localStreamRef.current.getAudioTracks().forEach((track) => {
        track.enabled = !track.enabled;
      });
      setIsMuted((prev) => !prev);
    }
  };

  const toggleCamera = () => {
    if (localStreamRef.current) {
      localStreamRef.current.getVideoTracks().forEach((track) => {
        track.enabled = !track.enabled;
      });
      setIsCameraOff((prev) => !prev);
    }
  };

  const toggleScreenShare = async () => {
    if (!peerConnectionRef.current) return;

    if (isScreenSharing) {
      // Revert to camera stream
      if (screenStreamRef.current) {
        screenStreamRef.current.getTracks().forEach((t) => t.stop());
        screenStreamRef.current = null;
      }
      const videoTrack = localStreamRef.current?.getVideoTracks()[0];
      if (videoTrack) {
        const sender = peerConnectionRef.current.getSenders().find((s) => s.track?.kind === 'video');
        if (sender) sender.replaceTrack(videoTrack);
        if (localVideoRef.current) localVideoRef.current.srcObject = localStreamRef.current;
      }
      setIsScreenSharing(false);
      socket.emit('screenShareToggle', { to: remoteUserId, isSharing: false });
    } else {
      try {
        const displayStream = await navigator.mediaDevices.getDisplayMedia({ video: true });
        screenStreamRef.current = displayStream;
        const screenTrack = displayStream.getVideoTracks()[0];

        const sender = peerConnectionRef.current.getSenders().find((s) => s.track?.kind === 'video');
        if (sender) sender.replaceTrack(screenTrack);
        if (localVideoRef.current) localVideoRef.current.srcObject = displayStream;

        screenTrack.onended = () => {
          toggleScreenShare();
        };

        setIsScreenSharing(true);
        socket.emit('screenShareToggle', { to: remoteUserId, isSharing: true });
      } catch (err) {
        console.error('Screen sharing error:', err);
        toast.error('Screen sharing cancelled');
      }
    }
  };

  useEffect(() => {
    if (!socket) return;

    const handleCallAccepted = async ({ answer, callLogId }) => {
      try {
        if (callLogId) callLogIdRef.current = callLogId;
        if (peerConnectionRef.current) {
          await peerConnectionRef.current.setRemoteDescription(new RTCSessionDescription(answer));
          setCallState('connected');
          startTimer();
        }
      } catch (error) {
        console.error('Error handling call accepted:', error);
      }
    };

    const handleIceCandidate = async ({ candidate }) => {
      try {
        if (peerConnectionRef.current && candidate) {
          await peerConnectionRef.current.addIceCandidate(new RTCIceCandidate(candidate));
        }
      } catch (error) {
        console.error('Error adding ICE candidate:', error);
      }
    };

    const handleCallRejected = ({ reason }) => {
      toast.error(reason || 'Call rejected', { icon: '📵' });
      setCallState('ended');
      cleanup();
      setTimeout(() => onClose(), 1500);
    };

    const handleCallEnded = () => {
      setCallState('ended');
      cleanup();
      setTimeout(() => onClose(), 1000);
    };

    socket.on('callAccepted', handleCallAccepted);
    socket.on('iceCandidate', handleIceCandidate);
    socket.on('callRejected', handleCallRejected);
    socket.on('callEnded', handleCallEnded);

    return () => {
      socket.off('callAccepted', handleCallAccepted);
      socket.off('iceCandidate', handleIceCandidate);
      socket.off('callRejected', handleCallRejected);
      socket.off('callEnded', handleCallEnded);
    };
  }, [socket, cleanup, onClose, startTimer]);

  useEffect(() => {
    if (!isIncoming) {
      initiateCall();
    }
    return () => cleanup();
  }, []);

  if (callState === 'ringing') {
    return (
      <div className="video-call-overlay">
        <div className="video-call-incoming">
          <div className="incoming-call-pulse"></div>
          <div className="incoming-call-avatar">
            {remoteUserName?.charAt(0).toUpperCase() || '?'}
          </div>
          <h2 className="incoming-call-name">{remoteUserName || 'Unknown'}</h2>
          <p className="incoming-call-label">Incoming {isVoiceOnly ? 'voice' : 'video'} call...</p>
          <div className="incoming-call-actions">
            <button className="call-reject-btn" onClick={rejectCall} title="Reject">
              ✕
            </button>
            <button className="call-accept-btn" onClick={acceptCall} title="Accept">
              📞
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="video-call-overlay">
      <div className={`video-call-container ${isVoiceOnly ? 'voice-only' : ''}`}>
        {!isVoiceOnly && (
          <video ref={remoteVideoRef} autoPlay playsInline className="video-call-remote" />
        )}

        {isVoiceOnly && (
          <>
            <audio ref={remoteVideoRef} autoPlay />
            <div className="voice-call-bg">
              <div className="voice-call-avatar-large">
                {remoteUserName?.charAt(0).toUpperCase() || '?'}
              </div>
            </div>
          </>
        )}

        {!isVoiceOnly && (
          <video ref={localVideoRef} autoPlay playsInline muted className="video-call-local" />
        )}

        <div className="video-call-info">
          <span className="video-call-name">{remoteUserName || 'Unknown'}</span>
          {callState === 'calling' && <span className="video-call-status">Calling...</span>}
          {callState === 'connected' && (
            <span className="video-call-timer">{formatDuration(callDuration)}</span>
          )}
        </div>

        <div className="video-call-controls">
          <button
            className={`video-call-control-btn ${isMuted ? 'active' : ''}`}
            onClick={toggleMute}
            title={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? '🔇' : '🎙️'}
          </button>

          {!isVoiceOnly && (
            <button
              className={`video-call-control-btn ${isCameraOff ? 'active' : ''}`}
              onClick={toggleCamera}
              title={isCameraOff ? 'Turn on camera' : 'Turn off camera'}
            >
              {isCameraOff ? '📹 Off' : '📹 On'}
            </button>
          )}

          {!isVoiceOnly && (
            <button
              className={`video-call-control-btn ${isScreenSharing ? 'active' : ''}`}
              onClick={toggleScreenShare}
              title={isScreenSharing ? 'Stop Screen Share' : 'Share Screen'}
            >
              🖥️
            </button>
          )}

          <button className="video-call-end-btn" onClick={handleEndCall} title="End call">
            🔴
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoCall;
