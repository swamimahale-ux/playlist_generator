import { useEffect, useMemo, useRef, useState } from 'react'
import './App.css'

const MOODS = [
  {
    id: 'car-drive',
    label: 'Car Drive',
    genre: 'Synthwave',
    detail: 'Night highways with neon shimmer and steady momentum.',
  },
  {
    id: 'roof-party',
    label: 'Roof Party',
    genre: 'Dance Pop',
    detail: 'Bright hooks, fast rhythms, and city-lit energy.',
  },
  {
    id: 'workout',
    label: 'Workout',
    genre: 'Electro Rock',
    detail: 'Heavy pulses, bold drops, and high-intensity drive.',
  },
  {
    id: 'chill-night',
    label: 'Chill Night',
    genre: 'Lo-Fi Soul',
    detail: 'Soft textures, warm keys, and late-night calm.',
  },
  {
    id: 'focus',
    label: 'Focus',
    genre: 'Ambient Tech',
    detail: 'Clean layers, steady tempo, and distraction-free flow.',
  },
  {
    id: 'summer-vibes',
    label: 'Summer Vibes',
    genre: 'Tropical House',
    detail: 'Sunny chords, airy beats, and beach-day lift.',
  },
]

const FEATURED_ARTISTS = [
  {
    name: 'Taylor Swift',
    listeners: '9990000',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Taylor_Swift_at_the_2023_MTV_Video_Music_Awards_%283%29.png/960px-Taylor_Swift_at_the_2023_MTV_Video_Music_Awards_%283%29.png',
  },
  {
    name: 'Sabrina Carpenter',
    listeners: '5100000',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/Sabrina_Carpenter_-_O2_Arena_2025_-_086_%28cropped_2%29.jpg/250px-Sabrina_Carpenter_-_O2_Arena_2025_-_086_%28cropped_2%29.jpg',
  },
  {
    name: 'The Weeknd',
    listeners: '10300000',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/a/a0/The_Weeknd_Portrait_by_Brian_Ziff.jpg',
  },
  {
    name: 'Drake',
    listeners: '9100000',
    image:
      'https://ichef.bbci.co.uk/ace/standard/976/cpsprodpb/18357/production/_121995199_gettyimages-1172292629.jpg',
  },
  {
    name: 'Billie Eilish',
    listeners: '8200000',
    image:
      'https://assets.vogue.com/photos/609bb445758287e5e091eeed/4:3/w_1999,h_1499,c_limit/Billie-Eilish-Happier-Than-Ever.jpeg',
  },
  {
    name: 'Ariana Grande',
    listeners: '8800000',
    image:
      'https://cdn.britannica.com/92/211792-050-E764F875/American-singer-Ariana-Grande-2018.jpg',
  },
  {
    name: 'Dua Lipa',
    listeners: '7600000',
    image:
      'https://m.media-amazon.com/images/M/MV5BYmRjM2RlZjItMDZhNS00MTM2LThiZDUtZDQxMmVjYjQ2ZmM4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
  },
  {
    name: 'Post Malone',
    listeners: '7400000',
    image:
      'https://hips.hearstapps.com/hmg-prod/images/post-malone-attends-the-road-house-world-premiere-during-news-photo-1727445361.jpg',
  },
  {
    name: 'Olivia Rodrigo',
    listeners: '6500000',
    image:
      'https://www.billboard.com/wp-content/uploads/2023/07/Olivia-Rodrigo-cr-Larissa-Hofmann-press-04-2023-billboard-1548.jpg?w=942&h=628&crop=1',
  },
  {
    name: 'Bruno Mars',
    listeners: '7000000',
    image: 'https://i.scdn.co/image/ab6761610000e5ebc7688aad1bf03986934d7e26',
  },
]


const MOOD_TRACKS = {
  'car-drive': [
    'Midnight Horizon',
    'Neon Skyline',
    'Cruise Control',
    'Side Street Glow',
    'Highway Bloom',
    'Satellite Lights',
    'Open Road Pulse',
    'Coastline Echo',
    'Window Down',
  ],
  'roof-party': [
    'City Confetti',
    'Skyline Sparks',
    'Afterglow Anthem',
    'Rooftop Riptide',
    'Champagne Strobe',
    'Glowstick Hearts',
    'Midnight Toast',
    'Velocity Kisses',
    'Nightfall Bounce',
  ],
  workout: [
    'Momentum Forge',
    'Iron Pulse',
    'Adrenaline Arc',
    'Heavy Tempo',
    'Core Voltage',
    'Turbo Reps',
    'Power Set',
    'Endorphin Drive',
    'Final Sprint',
  ],
  'chill-night': [
    'Moonlit Drape',
    'Soft Static',
    'Lavender Smoke',
    'Night Bloom',
    'Velvet Drift',
    'Quiet City',
    'Slow Orbit',
    'Midnight Citrus',
    'Low Tide',
  ],
  focus: [
    'Deep Work',
    'Clear Intent',
    'Signal Flow',
    'Laser Lines',
    'Precision Calm',
    'Quiet Circuit',
    'Measured Steps',
    'Glass Focus',
    'Infinite Loop',
  ],
  'summer-vibes': [
    'Salted Breeze',
    'Sunset Citrus',
    'Boardwalk Beat',
    'Golden Hour',
    'Palm Shadow',
    'Tide Pool',
    'Beach Glow',
    'Sunroof Days',
    'Ocean Soda',
  ],
}

const normalizeImageUrl = (url = '') => url.replace(/^http:/, 'https:')

const getBestImage = (artist) => {
  const images = artist?.image || []
  const best = images.find((img) => img.size === 'extralarge')
  const url = best?.['#text'] || images[images.length - 1]?.['#text'] || ''
  return url ? normalizeImageUrl(url) : ''
}

const getArtistImage = (artist) => {
  if (!artist?.image) return ''
  if (typeof artist.image === 'string') return artist.image
  if (Array.isArray(artist.image)) return getBestImage(artist)
  return ''
}

const isFeaturedArtist = (name = '') =>
  FEATURED_ARTISTS.some((artist) => artist.name === name)

const getSpotifySearchUrl = (title, artist) => {
  const query = encodeURIComponent(`${title} ${artist}`)
  return `https://open.spotify.com/search/${query}`
}

const getInitials = (name = '') => {
  const parts = name.split(' ').filter(Boolean)
  if (parts.length === 0) return ''
  if (parts.length === 1) return parts[0][0]
  return `${parts[0][0]}${parts[1][0]}`
}

const shuffleTracks = (list) => {
  const copy = [...list]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

const getMoodSeed = (value = '') =>
  value.split('').reduce((total, char) => total + char.charCodeAt(0), 0)

const shuffleTracksWithSeed = (list, seedValue) => {
  const copy = [...list]
  let seed = seedValue || 1
  for (let i = copy.length - 1; i > 0; i -= 1) {
    seed = (seed * 9301 + 49297) % 233280
    const j = Math.floor((seed / 233280) * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

const fetchItunesArtistImage = async (artistName) => {
  try {
    const response = await fetch(
      `https://itunes.apple.com/search?term=${encodeURIComponent(
        artistName
      )}&entity=album&limit=1`
    )
    const data = await response.json()
    const artwork = data?.results?.[0]?.artworkUrl100
    return artwork ? normalizeImageUrl(artwork.replace('100x100', '400x400')) : ''
  } catch (error) {
    return ''
  }
}

const fetchItunesPreview = async (title, artist) => {
  try {
    const response = await fetch(
      `https://itunes.apple.com/search?term=${encodeURIComponent(
        `${title} ${artist}`
      )}&entity=song&limit=1`
    )
    const data = await response.json()
    const preview = data?.results?.[0]?.previewUrl
    return preview ? normalizeImageUrl(preview) : ''
  } catch (error) {
    return ''
  }
}


function App() {
  const apiKey = import.meta.env.VITE_LASTFM_API_KEY
  const [step, setStep] = useState(1)
  const [mood, setMood] = useState('')
  const [playlist, setPlaylist] = useState([])
  const [topArtists] = useState(FEATURED_ARTISTS)
  const [searchTerm, setSearchTerm] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [searchStatus, setSearchStatus] = useState('idle')
  const [selectedArtists, setSelectedArtists] = useState([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [artistImages, setArtistImages] = useState({})
  const [brokenImages, setBrokenImages] = useState({})
  const [previewingId, setPreviewingId] = useState('')
  const [theme, setTheme] = useState('default')
  const audioRef = useRef(null)
  const panelRef = useRef(null)

  useEffect(() => {
    document.body.dataset.theme = theme
  }, [theme])


  const artistList = useMemo(() => {
    if (searchResults.length > 0) return searchResults
    return topArtists
  }, [searchResults, topArtists])

  const handleSearch = async (event) => {
    event.preventDefault()
    if (!apiKey || !searchTerm.trim()) {
      setSearchResults([])
      return
    }

    setSearchStatus('loading')
    try {
      const response = await fetch(
        `https://ws.audioscrobbler.com/2.0/?method=artist.search&artist=${encodeURIComponent(
          searchTerm.trim()
        )}&api_key=${apiKey}&format=json&limit=8`
      )
      const data = await response.json()
      const matches = data?.results?.artistmatches?.artist || []
      const normalized = Array.isArray(matches) ? matches : [matches]
      setSearchResults(normalized)
      setSearchStatus('ready')
    } catch (error) {
      setSearchStatus('error')
    }
  }

  const clearSearch = () => {
    setSearchTerm('')
    setSearchResults([])
    setSearchStatus('idle')
  }

  const fetchArtistInfo = async (artistName) => {
    if (!apiKey) return {}
    try {
      const response = await fetch(
        `https://ws.audioscrobbler.com/2.0/?method=artist.getinfo&artist=${encodeURIComponent(
          artistName
        )}&api_key=${apiKey}&format=json`
      )
      const data = await response.json()
      const artist = data?.artist
      return {
        listeners: artist?.stats?.listeners,
        playcount: artist?.stats?.playcount,
        tags: artist?.tags?.tag?.slice(0, 3) || [],
        bio: artist?.bio?.summary || '',
        url: artist?.url || '',
        image: artist?.image || [],
      }
    } catch (error) {
      return {}
    }
  }

  const fetchTopTracksForArtist = async (artistName) => {
    if (!apiKey) return []
    try {
      const response = await fetch(
        `https://ws.audioscrobbler.com/2.0/?method=artist.gettoptracks&artist=${encodeURIComponent(
          artistName
        )}&api_key=${apiKey}&format=json&limit=20`
      )
      const data = await response.json()
      const tracks = data?.toptracks?.track || []
      return tracks.map((track) => ({
        title: track.name,
        artist: track.artist?.name || artistName,
        genre: MOODS.find((item) => item.id === mood)?.genre,
      }))
    } catch (error) {
      return []
    }
  }

  const resolveArtistImage = (artist) => {
    if (!artist?.name) return ''
    const cachedImage = artistImages[artist.name] || ''
    if (brokenImages[artist.name]) return cachedImage
    if (isFeaturedArtist(artist.name)) return getArtistImage(artist) || cachedImage
    return cachedImage
  }

  const handleImageError = async (artistName) => {
    if (!artistName) return
    setBrokenImages((prev) => ({
      ...prev,
      [artistName]: true,
    }))

    if (artistImages[artistName]) return
    const fallback = await fetchItunesArtistImage(artistName)
    if (fallback) {
      setArtistImages((prev) => ({
        ...prev,
        [artistName]: fallback,
      }))
      setBrokenImages((prev) => ({
        ...prev,
        [artistName]: false,
      }))
    }
  }

  useEffect(() => {
    if (!apiKey || artistList.length === 0) return

    let isActive = true

    const enrichImages = async () => {
      const missing = artistList.filter((artist) => !artistImages[artist.name])

      if (missing.length === 0) return

      const updates = {}
      await Promise.all(
        missing.map(async (artist) => {
          const fallback = await fetchItunesArtistImage(artist.name)
          if (fallback) {
            updates[artist.name] = fallback
            return
          }
          const info = await fetchArtistInfo(artist.name)
          const image = getBestImage(info)
          if (image) {
            updates[artist.name] = image
          }
        })
      )

      if (isActive && Object.keys(updates).length > 0) {
        setArtistImages((prev) => ({
          ...prev,
          ...updates,
        }))
      }
    }

    enrichImages()

    return () => {
      isActive = false
    }
  }, [apiKey, artistList, artistImages])

  const toggleArtist = async (artist) => {
    const alreadySelected = selectedArtists.some(
      (item) => item.name === artist.name
    )

    if (alreadySelected) {
      setSelectedArtists((prev) =>
        prev.filter((item) => item.name !== artist.name)
      )
      return
    }

    const extraInfo = await fetchArtistInfo(artist.name)
    setSelectedArtists((prev) => [
      ...prev,
      {
        ...artist,
        ...extraInfo,
      },
    ])
  }

  const handleGeneratePlaylist = async () => {
    setIsGenerating(true)
    setStep(3)

    const startTime = Date.now()
    const moodSeed = getMoodSeed(mood || 'mix')
    const trackBuckets = await Promise.all(
      selectedArtists.map((artist) => fetchTopTracksForArtist(artist.name))
    )

    const combined = trackBuckets.flat()
    const unique = []
    const seen = new Set()
    combined.forEach((track) => {
      const key = `${track.title}-${track.artist}`
      if (!seen.has(key)) {
        seen.add(key)
        unique.push(track)
      }
    })

    const desiredCount = 30
    const fallbackTracks = (MOOD_TRACKS[mood] || []).map((title, index) => ({
      title,
      artist:
        selectedArtists[index % selectedArtists.length]?.name || 'Various Artists',
      genre: MOODS.find((item) => item.id === mood)?.genre,
    }))

    const pool = unique.length > 0 ? unique : fallbackTracks
    const moodShuffle = shuffleTracksWithSeed(pool, moodSeed)
    const curated = moodShuffle.slice(0, desiredCount)

    if (curated.length < desiredCount && pool.length > 0) {
      let index = 0
      while (curated.length < desiredCount) {
        curated.push(moodShuffle[index % moodShuffle.length])
        index += 1
      }
    }

    const withIds = curated.map((track) => ({
      ...track,
      id: `${track.title}-${track.artist}`,
    }))

    const elapsed = Date.now() - startTime
    const remaining = Math.max(0, 3000 - elapsed)

    setTimeout(() => {
      setPlaylist(withIds)
      setIsGenerating(false)
      setStep(4)
    }, remaining)
  }

  useEffect(() => {
    if (playlist.length === 0) return

    let isActive = true

    const enrichPreviews = async () => {
      const missing = playlist.filter((track) => !track.preview)
      if (missing.length === 0) return

      const updates = await Promise.all(
        missing.map(async (track) => ({
          id: track.id,
          preview: await fetchItunesPreview(track.title, track.artist),
        }))
      )

      if (!isActive) return

      setPlaylist((prev) =>
        prev.map((track) => {
          const update = updates.find((item) => item.id === track.id)
          return update?.preview ? { ...track, preview: update.preview } : track
        })
      )
    }

    enrichPreviews()

    return () => {
      isActive = false
    }
  }, [playlist])


  const openSpotifyTrack = (track) => {
    if (!track) return
    const searchUrl = getSpotifySearchUrl(track.title, track.artist)
    window.open(searchUrl, '_blank', 'noreferrer')
  }

  const handlePreviewToggle = (track, event) => {
    event.stopPropagation()
    if (!track.preview || !audioRef.current) return

    const audio = audioRef.current
    if (previewingId === track.id && !audio.paused) {
      audio.pause()
      return
    }

    if (audio.src !== track.preview) {
      audio.src = track.preview
    }

    audio.play()
    setPreviewingId(track.id)
  }

  const resetFlow = () => {
    setMood('')
    setPlaylist([])
    setStep(1)
  }

  const goToStep = (nextStep) => {
    setStep(nextStep)
    panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const selectedGenres = useMemo(() => {
    const names = selectedArtists.flatMap((artist) =>
      (artist.tags || []).map((tag) => tag.name)
    )
    return [...new Set(names)].filter(Boolean)
  }, [selectedArtists])

  const handleStepClick = (nextStep) => {
    if (nextStep >= step) return
    if (nextStep < 2) {
      setMood('')
      setPlaylist([])
    }
    if (nextStep < 4) {
      setPlaylist([])
    }
    if (nextStep < 3) {
      setIsGenerating(false)
    }
    setStep(nextStep)
  }

  return (
    <div className="app">
      <div className="music-ambience" aria-hidden="true">
        <div className="music-sweep" />
        <div className="music-wave" />
        <div className="music-spectrum">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="music-notes">
          <span>♪</span>
          <span>♫</span>
          <span>♩</span>
          <span>♬</span>
        </div>
      </div>
      <nav className="theme-bar" aria-label="Theme selection">
        <span className="theme-label">Theme</span>
        <div className="theme-buttons" role="group" aria-label="Theme options">
          <button
            type="button"
            className={`theme-btn ${theme === 'default' ? 'active' : ''}`}
            onClick={() => setTheme('default')}
          >
            Default
          </button>
          <button
            type="button"
            className={`theme-btn ${theme === 'dark' ? 'active' : ''}`}
            onClick={() => setTheme('dark')}
          >
            Dark
          </button>
          <button
            type="button"
            className={`theme-btn ${theme === 'cherry-sky' ? 'active' : ''}`}
            onClick={() => setTheme('cherry-sky')}
          >
            Cherry Pop
          </button>
          <button
            type="button"
            className={`theme-btn ${theme === 'electric' ? 'active' : ''}`}
            onClick={() => setTheme('electric')}
          >
            Electric
          </button>
          <button
            type="button"
            className={`theme-btn ${theme === 'pink' ? 'active' : ''}`}
            onClick={() => setTheme('pink')}
          >
            Pink
          </button>
          <button
            type="button"
            className={`theme-btn ${theme === 'sunburst' ? 'active' : ''}`}
            onClick={() => setTheme('sunburst')}
          >
            Sunburst
          </button>
        </div>
      </nav>
      <header className="hero">
        <div className="hero-copy">
          <span className="eyebrow">Skyline Playlist Studio</span>
          <h1>Craft a playlist that moves with your night.</h1>
          <p>
            Search artists, build a mood, and let the generator deliver a fresh
            mix in seconds.
          </p>
          <div className="hero-actions">
            <button
              className="primary"
              onClick={() => goToStep(1)}
              type="button"
            >
              Start Building
            </button>
            <button
              className="ghost"
              onClick={() => goToStep(2)}
              type="button"
              disabled={selectedArtists.length < 2}
            >
              Skip to Mood
            </button>
          </div>
        </div>
        <div className="hero-card">
          <img
            className="hero-radio"
            src="https://img.freepik.com/premium-vector/cartoon-drawing-radio-with-cartoon-face-big-round-black-white-face_339976-2074.jpg"
            alt=""
            aria-hidden="true"
            loading="lazy"
          />
          <div className="floating-badge">Live Mix</div>
          <div className="ticker">
            <span>Now spinning</span>
            <strong>{selectedArtists[0]?.name || 'Your picks'}</strong>
          </div>
          <div className="hero-avatars">
            {(selectedArtists.length > 0 ? selectedArtists : artistList)
              .slice(0, 4)
              .map((artist) => {
                const image = resolveArtistImage(artist)
                return (
                  <div key={`hero-avatar-${artist.name}`} className="avatar">
                    {image ? (
                      <img
                        src={image}
                        alt={artist.name}
                        loading="lazy"
                        onError={() => handleImageError(artist.name)}
                      />
                    ) : (
                      <span>{getInitials(artist.name)}</span>
                    )}
                  </div>
                )
              })}
          </div>
          <div className="pulse-stack">
            <span className="pulse" />
            <span className="pulse" />
            <span className="pulse" />
          </div>
          <div className="note-cloud">
            <span>♪</span>
            <span>♫</span>
            <span>♪</span>
          </div>
          <div className="hero-metrics">
            <div>
              <strong>{selectedArtists.length || 0}</strong>
              <span>Artists</span>
            </div>
            <div>
              <strong>{mood ? '1' : '0'}</strong>
              <span>Mood</span>
            </div>
            <div>
              <strong>{playlist.length || 9}</strong>
              <span>Tracks</span>
            </div>
          </div>
        </div>
      </header>

      <section className="hero-strip">
        <div className="strip-card">
          <h3>Mix checklist</h3>
          <p>Everything you need before generating a playlist.</p>
          <div className="status-grid">
            <div className="status-item">
              <strong>
                {selectedGenres.length > 0
                  ? selectedGenres.slice(0, 3).join(', ')
                  : 'Pick artists'}
              </strong>
              <span>Top genres</span>
            </div>
            <div className="status-item">
              <strong>{mood ? 'Set' : 'Pick 1'}</strong>
              <span>Mood</span>
            </div>
            <div className="status-item">
              <strong>
                {selectedArtists.length >= 2 && mood ? 'Ready' : 'Not ready'}
              </strong>
              <span>Generate</span>
            </div>
          </div>
        </div>
        <div className="strip-card highlight">
          <h3>Quick actions</h3>
          <p>Stay focused while you build the mix.</p>
          <div className="action-row">
            <button className="ghost tiny" type="button" onClick={clearSearch}>
              Clear search
            </button>
            <button
              className="ghost tiny"
              type="button"
              onClick={() => setStep(2)}
              disabled={selectedArtists.length < 2}
            >
              Choose mood
            </button>
            <button className="ghost tiny" type="button" onClick={resetFlow}>
              Reset mix
            </button>
          </div>
        </div>
        <div className="strip-card">
          <h3>Mix snapshot</h3>
          <p>See the current shape of your playlist.</p>
          <div className="mix-grid">
            <div>
              <strong>{MOODS.find((item) => item.id === mood)?.label || 'None'}</strong>
              <span>Mood</span>
            </div>
            <div>
              <strong>{selectedArtists.length}</strong>
              <span>Artists</span>
            </div>
            <div>
              <strong>{playlist.length || 0}</strong>
              <span>Tracks</span>
            </div>
          </div>
          <div className="mini-list">
            {(selectedArtists.length > 0
              ? selectedArtists.slice(0, 3)
              : [{ name: 'Pick artists to start' }]
            ).map((artist) => (
              <span key={`mini-${artist.name}`}>{artist.name}</span>
            ))}
          </div>
        </div>
      </section>

      <main className="layout" ref={panelRef}>
        <aside className="my-artists">
          <div className="panel-header">
            <h2>My Artists</h2>
            <span className="count">{selectedArtists.length}</span>
          </div>
          {selectedArtists.length === 0 ? (
            <p className="muted">Pick at least two artists to unlock the mix.</p>
          ) : (
            <>
              <div className="artist-badges">
                {selectedArtists.map((artist) => (
                  <button
                    key={artist.name}
                    type="button"
                    className="badge"
                    onClick={() => toggleArtist(artist)}
                    aria-label={`Remove ${artist.name}`}
                  >
                    {artist.name}
                    <span>×</span>
                  </button>
                ))}
              </div>
              <div className="selected-list">
                {selectedArtists.map((artist) => {
                  const image = resolveArtistImage(artist)
                  return (
                    <div key={`${artist.name}-card`} className="selected-card">
                      <div className="selected-image">
                        {image ? (
                          <img
                            src={image}
                            alt={artist.name}
                            loading="lazy"
                            onError={() => handleImageError(artist.name)}
                          />
                        ) : (
                          <div className="placeholder" aria-hidden="true">
                            {getInitials(artist.name)}
                          </div>
                        )}
                      </div>
                      <div>
                        <h4>{artist.name}</h4>
                        <p>
                          {artist.listeners
                            ? `${Number(artist.listeners).toLocaleString()} listeners`
                            : 'Artist spotlight'}
                        </p>
                        {artist.tags?.length > 0 && (
                          <span className="mini-tag">{artist.tags[0].name}</span>
                        )}
                      </div>
                      <button
                        className="remove"
                        type="button"
                        onClick={() => toggleArtist(artist)}
                        aria-label={`Remove ${artist.name}`}
                      >
                        ×
                      </button>
                    </div>
                  )
                })}
              </div>
            </>
          )}
          <div className="artist-insights">
            <h3>Top Stats</h3>
            <div className="stat-list">
              <div>
                <span>Total listeners</span>
                <strong>
                  {selectedArtists
                    .reduce(
                      (total, artist) =>
                        total + Number(artist.listeners || 0),
                      0
                    )
                    .toLocaleString() || '0'}
                </strong>
              </div>
              <div>
                <span>Selected tags</span>
                <strong>
                  {selectedArtists[0]?.tags?.[0]?.name || '—'}
                </strong>
              </div>
            </div>
          </div>
        </aside>

        <section className="panel">
          <div className="stepper">
            {[1, 2, 3, 4].map((index) => (
              <button
                key={index}
                className={`step ${step >= index ? 'active' : ''}`}
                type="button"
                onClick={() => handleStepClick(index)}
                disabled={index >= step}
              >
                <span>{index}</span>
                <p>
                  {index === 1 && 'Artists'}
                  {index === 2 && 'Mood'}
                  {index === 3 && 'Pulse'}
                  {index === 4 && 'Playlist'}
                </p>
              </button>
            ))}
          </div>

          {step === 1 && (
            <div className="step-content slideDown">
              <div className="panel-header">
                <div>
                  <h2>Select artists</h2>
                  <p className="muted">Choose at least two to continue.</p>
                </div>
                <button
                  className="primary"
                  onClick={() => setStep(2)}
                  type="button"
                  disabled={selectedArtists.length < 2}
                >
                  Continue
                </button>
              </div>

              <form className="search" onSubmit={handleSearch}>
                <div className="search-input">
                  <input
                    type="search"
                    placeholder="Search singers, bands, producers..."
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                    aria-label="Search for singers"
                  />
                  <span className="search-glow" aria-hidden="true" />
                </div>
                <div className="search-actions">
                  <button className="ghost" type="submit">
                    Search
                  </button>
                  <button className="ghost" type="button" onClick={clearSearch}>
                    Clear
                  </button>
                </div>
              </form>

              {!apiKey && (
                <div className="alert">
                  Add your Last.fm API key to <code>.env</code> as
                  <code>VITE_LASTFM_API_KEY</code> to enable live search.
                </div>
              )}

              {searchStatus === 'loading' && (
                <p className="muted">Searching artists...</p>
              )}
              {searchStatus === 'error' && (
                <p className="muted">Search failed. Try again in a moment.</p>
              )}

              <div className="artist-grid">
                {artistList.map((artist) => {
                  const selected = selectedArtists.some(
                    (item) => item.name === artist.name
                  )
                  const image = resolveArtistImage(artist)
                  const listeners = artist.listeners || artist.playcount
                  return (
                    <button
                      type="button"
                      key={artist.name}
                      className={`artist-card ${selected ? 'selected' : ''}`}
                      onClick={() => toggleArtist(artist)}
                      aria-pressed={selected}
                    >
                      <div className="artist-image">
                        {image ? (
                          <img
                            src={image}
                            alt={artist.name}
                            loading="lazy"
                            onError={() => handleImageError(artist.name)}
                          />
                        ) : (
                          <div className="placeholder" aria-hidden="true">
                            {getInitials(artist.name)}
                          </div>
                        )}
                      </div>
                      <div className="artist-meta">
                        <h3>{artist.name}</h3>
                        <p>
                          {listeners
                            ? `${Number(listeners).toLocaleString()} listeners`
                            : 'Fresh discovery'}
                        </p>
                        {artist.tags?.length > 0 && (
                          <div className="tag-row">
                            {artist.tags.slice(0, 2).map((tag) => (
                              <span key={tag.name}>{tag.name}</span>
                            ))}
                          </div>
                        )}
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="step-content fadeIn">
              <div className="panel-header">
                <div>
                  <h2>Choose a mood</h2>
                  <p className="muted">Pick one to shape the playlist energy.</p>
                </div>
                <button
                  className="primary primary-large"
                  onClick={handleGeneratePlaylist}
                  type="button"
                  disabled={!mood || selectedArtists.length < 2}
                >
                  Generate
                </button>
              </div>
              <div className="mood-grid">
                {MOODS.map((item) => (
                  <button
                    key={item.id}
                    className={`mood-card ${mood === item.id ? 'selected' : ''}`}
                    type="button"
                    onClick={() => setMood(item.id)}
                    aria-pressed={mood === item.id}
                  >
                    <div>
                      <h3>{item.label}</h3>
                      <p>{item.genre}</p>
                      <p className="mood-detail">{item.detail}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="step-content generation">
              <div className="pulse-stack large">
                <span className="pulse" />
                <span className="pulse" />
                <span className="pulse" />
              </div>
              <div className="note-cloud animated">
                <span>♪</span>
                <span>♫</span>
                <span>♬</span>
                <span>♪</span>
              </div>
              <h2>Spinning your mix</h2>
              <p className="muted">Layering songs with {MOODS.find((m) => m.id === mood)?.genre} energy.</p>
              {isGenerating && <div className="loader-bar" />}
            </div>
          )}

          {step === 4 && (
            <div className="step-content slideUp">
              <div className="panel-header">
                <div>
                  <h2>Curated playlist</h2>
                  <p className="muted">
                    {playlist.length} tracks inspired by {MOODS.find((m) => m.id === mood)?.label}.
                  </p>
                  <p className="muted preview-note">
                    Play is a short preview clip only.
                  </p>
                </div>
                <button className="ghost" type="button" onClick={resetFlow}>
                  Create Another
                </button>
              </div>
              <div className="playlist">
                {playlist.map((song, index) => {
                  return (
                    <div
                      key={`${song.title}-${index}`}
                      className="track"
                      role="button"
                      tabIndex={0}
                      onClick={() => openSpotifyTrack(song)}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter') openSpotifyTrack(song)
                      }}
                    >
                      <span className="track-number">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div className="track-info">
                        <h3>{song.title}</h3>
                        <p>{song.artist}</p>
                      </div>
                      <div className="track-actions">
                        <span className="genre-pill">{song.genre}</span>
                        <button
                          className="preview-btn"
                          type="button"
                          onClick={(event) => handlePreviewToggle(song, event)}
                          disabled={!song.preview}
                          aria-label={
                            song.preview && previewingId === song.id
                              ? 'Pause preview'
                              : 'Play preview'
                          }
                        >
                          {song.preview && previewingId === song.id
                            ? '❚❚'
                            : '▶'}
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
              <audio
                ref={audioRef}
                onEnded={() => setPreviewingId('')}
                aria-hidden="true"
              />
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

export default App
