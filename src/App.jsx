import React, { useState, useEffect } from 'react'
import { PDFDownloadLink, PDFViewer } from '@react-pdf/renderer'
import CVDocument from './components/CVDocument'
import './App.css'

const CV_VERSIONS = [
  { id: 'staff-po', name: 'Staff Product Owner', file: '/cv-sample-staff-po.json' },
  { id: 'product-manager', name: 'Senior Product Manager', file: '/cv-sample-product-manager.json' },
  { id: 'engineering-manager', name: 'Engineering Manager', file: '/cv-sample-engineering-manager.json' },
]

function App() {
  const [cvData, setCvData] = useState(null)
  const [activeVersion, setActiveVersion] = useState('staff-po')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const version = CV_VERSIONS.find(v => v.id === activeVersion)
    if (!version) return

    setLoading(true)
    fetch(version.file)
      .then(res => {
        if (!res.ok) throw new Error('Failed to load CV data')
        return res.json()
      })
      .then(data => {
        setCvData(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [activeVersion])

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading CV...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="error">
        <h2>Error</h2>
        <p>{error}</p>
      </div>
    )
  }

  const currentVersion = CV_VERSIONS.find(v => v.id === activeVersion)

  return (
    <div className="app">
      <header className="header">
        <h1>CV Maker</h1>
        <p className="subtitle">Tailored for AI Scanners & Human Readers</p>
      </header>

      <div className="version-tabs">
        {CV_VERSIONS.map(version => (
          <button
            key={version.id}
            className={`tab ${activeVersion === version.id ? 'active' : ''}`}
            onClick={() => setActiveVersion(version.id)}
          >
            {version.name}
          </button>
        ))}
      </div>

      <div className="actions">
        <PDFDownloadLink
          document={<CVDocument data={cvData} />}
          fileName={`Rui_Rego_${currentVersion.name.replace(/\s+/g, '_')}_CV.pdf`}
          className="btn btn-primary"
        >
          {({ loading }) => (loading ? 'Preparing PDF...' : 'Download PDF')}
        </PDFDownloadLink>
      </div>

      <main className="main">
        <div className="preview-container">
          <PDFViewer className="pdf-viewer">
            <CVDocument data={cvData} />
          </PDFViewer>
        </div>
      </main>
    </div>
  )
}

export default App