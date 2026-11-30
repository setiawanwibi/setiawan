import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { FiVolume2, FiVolumeX } from 'react-icons/fi'
import { useLanguage } from '../context/useLanguage'

/**
 * Floating iOS 26 Liquid Glass ambient audio pill.
 * Plays `/audio/backsound.mp3` when present, or falls back to a warm
 * Web Audio API ambient pad so background sound works out of the box.
 */
function AmbientAudio() {
  const { language } = useLanguage()
  const [isPlaying, setIsPlaying] = useState(false)
  const [userMuted, setUserMuted] = useState(() => {
    try {
      return localStorage.getItem('portfolio_bgm_muted') === '1'
    } catch {
      return false
    }
  })

  const audioRef = useRef(null)
  const useSynthRef = useRef(false)
  const ctxRef = useRef(null)
  const masterGainRef = useRef(null)
  const chordTimerRef = useRef(null)
  const isPlayingRef = useRef(false)

  const stopSynth = useCallback(() => {
    if (chordTimerRef.current) {
      clearInterval(chordTimerRef.current)
      chordTimerRef.current = null
    }
    if (ctxRef.current && masterGainRef.current) {
      const now = ctxRef.current.currentTime
      masterGainRef.current.gain.cancelScheduledValues(now)
      masterGainRef.current.gain.setTargetAtTime(0, now, 0.25)
      setTimeout(() => {
        ctxRef.current?.close().catch(() => {})
        ctxRef.current = null
        masterGainRef.current = null
      }, 450)
    }
  }, [])

  const startSynth = useCallback(() => {
    if (ctxRef.current) return true
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return false

    const ctx = new AudioCtx()
    const master = ctx.createGain()
    master.gain.setValueAtTime(0.0001, ctx.currentTime)
    master.gain.exponentialRampToValueAtTime(0.055, ctx.currentTime + 1.4)

    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(620, ctx.currentTime)

    filter.connect(master)
    master.connect(ctx.destination)

    ctxRef.current = ctx
    masterGainRef.current = master

    // Warm Cmaj9 -> Am9 -> Fmaj7 -> G6 ambient pad progression
    const chords = [
      [130.81, 196.0, 246.94, 293.66],
      [110.0, 164.81, 246.94, 261.63],
      [87.31, 164.81, 220.0, 261.63],
      [98.0, 164.81, 196.0, 246.94],
    ]
    let step = 0

    const playChord = () => {
      if (!ctxRef.current) return
      const now = ctx.currentTime
      const freqs = chords[step % chords.length]
      step += 1

      freqs.forEach((freq) => {
        const osc = ctx.createOscillator()
        const voiceGain = ctx.createGain()
        osc.type = 'sine'
        osc.frequency.setValueAtTime(freq, now)

        voiceGain.gain.setValueAtTime(0.0001, now)
        voiceGain.gain.linearRampToValueAtTime(0.22, now + 1.6)
        voiceGain.gain.linearRampToValueAtTime(0.0001, now + 5.8)

        osc.connect(voiceGain)
        voiceGain.connect(filter)
        osc.start(now)
        osc.stop(now + 6.0)
      })
    }

    playChord()
    chordTimerRef.current = setInterval(playChord, 5200)
    return true
  }, [])

  const notifyIsland = useCallback(
    (playing) => {
      window.dispatchEvent(
        new CustomEvent('dynamic-island', {
          detail: {
            icon: playing ? '♪' : '🔇',
            text: playing
              ? language === 'ID'
                ? 'Backsound Aktif'
                : 'Ambient Sound On'
              : language === 'ID'
              ? 'Backsound Dimatikan'
              : 'Sound Muted',
          },
        })
      )
    },
    [language]
  )

  const startPlayback = useCallback(
    async (showToast = false) => {
      if (isPlayingRef.current) return true

      const audio = audioRef.current
      if (audio && !useSynthRef.current) {
        try {
          audio.volume = 0.25
          await audio.play()
          isPlayingRef.current = true
          setIsPlaying(true)
          if (showToast) notifyIsland(true)
          return true
        } catch {
          // If MP3 missing or blocked, check if MP3 errored; otherwise browser blocked autoplay
          if (useSynthRef.current) {
            const ok = startSynth()
            if (ok) {
              isPlayingRef.current = true
              setIsPlaying(true)
              if (showToast) notifyIsland(true)
              return true
            }
          }
          return false
        }
      }

      const ok = startSynth()
      if (ok) {
        isPlayingRef.current = true
        setIsPlaying(true)
        if (showToast) notifyIsland(true)
        return true
      }
      return false
    },
    [notifyIsland, startSynth]
  )

  const stopPlayback = useCallback(
    (showToast = false) => {
      if (audioRef.current) {
        audioRef.current.pause()
      }
      stopSynth()
      isPlayingRef.current = false
      setIsPlaying(false)
      if (showToast) notifyIsland(false)
    },
    [notifyIsland, stopSynth]
  )

  useEffect(() => {
    if (userMuted) return

    let unlocked = false
    const tryUnlock = async () => {
      if (unlocked || isPlayingRef.current) return
      const started = await startPlayback(false)
      if (started) {
        unlocked = true
        window.removeEventListener('pointerdown', tryUnlock)
        window.removeEventListener('keydown', tryUnlock)
      }
    }

    // Attempt immediate autoplay; if blocked by browser, start on first interaction
    tryUnlock()
    window.addEventListener('pointerdown', tryUnlock, { passive: true })
    window.addEventListener('keydown', tryUnlock)

    return () => {
      window.removeEventListener('pointerdown', tryUnlock)
      window.removeEventListener('keydown', tryUnlock)
      stopPlayback(false)
    }
  }, [userMuted, startPlayback, stopPlayback])

  const handleToggle = async () => {
    if (isPlaying) {
      setUserMuted(true)
      try {
        localStorage.setItem('portfolio_bgm_muted', '1')
      } catch {
        // ignore
      }
      stopPlayback(true)
    } else {
      setUserMuted(false)
      try {
        localStorage.setItem('portfolio_bgm_muted', '0')
      } catch {
        // ignore
      }
      await startPlayback(true)
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/backsound.mp3"
        loop
        preload="none"
        onError={() => {
          useSynthRef.current = true
        }}
      />

      <motion.button
        type="button"
        className={`ambient-audio-pill ${isPlaying ? 'playing' : ''}`}
        onClick={handleToggle}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.45 }}
        whileTap={{ scale: 0.95 }}
        aria-label={isPlaying ? 'Mute background music' : 'Play background music'}
        title={isPlaying ? 'Mute Backsound' : 'Play Backsound'}
      >
        <span className="audio-eq" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>

        <span className="audio-pill-label">
          {isPlaying
            ? language === 'ID'
              ? 'Suara Aktif'
              : 'Ambient'
            : language === 'ID'
            ? 'Putar Musik'
            : 'Sound Off'}
        </span>

        <span className="audio-pill-icon">
          {isPlaying ? <FiVolume2 /> : <FiVolumeX />}
        </span>
      </motion.button>
    </>
  )
}

export default AmbientAudio
