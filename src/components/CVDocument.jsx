import React from 'react'
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Image
} from '@react-pdf/renderer'
import { profileImage } from '../profile-base64'

// Color scheme - sober, professional
const colors = {
  primary: '#1e3a5f',      // Deep navy blue
  secondary: '#4a6fa5',   // Slate blue
  accent: '#6b8cae',      // Light slate
  sidebar: '#1e3a5f',     // Deep navy
  sidebarText: '#ffffff',
  sidebarAccent: '#a8c5e2',
  text: '#2d3748',
  textLight: '#4a5568',
  textMuted: '#718096',
  border: '#e2e8f0'
}

const styles = StyleSheet.create({
  page: {
    fontFamily: 'Helvetica',
    fontSize: 10,
    backgroundColor: '#ffffff',
    color: colors.text
  },
  sidebar: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: '30%',
    backgroundColor: colors.sidebar,
    padding: 18,
    paddingTop: 20
  },
  main: {
    position: 'absolute',
    left: '30%',
    top: 0,
    bottom: 0,
    right: 0,
    padding: 20,
    paddingTop: 20
  },
  photo: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
    alignSelf: 'center'
  },
  sidebarName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.sidebarText,
    textAlign: 'center',
    marginBottom: 2
  },
  sidebarTitle: {
    fontSize: 10,
    color: colors.sidebarAccent,
    textAlign: 'center',
    marginBottom: 14
  },
  sidebarSection: {
    marginBottom: 12
  },
  sidebarSectionTitle: {
    fontSize: 10,
    fontWeight: 'bold',
    color: colors.sidebarAccent,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 6,
    paddingBottom: 3,
    borderBottom: '1 solid #2d4a6f'
  },
  contactText: {
    color: colors.sidebarText,
    fontSize: 9,
    marginBottom: 4,
    lineHeight: 1.4
  },
  skillsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4
  },
  skillTag: {
    backgroundColor: '#2d4a6f',
    color: colors.sidebarText,
    fontSize: 8,
    padding: '3 6',
    marginBottom: 3,
    marginRight: 3,
    borderRadius: 2
  },
  section: {
    marginBottom: 12
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 8,
    paddingBottom: 3,
    borderBottom: '2 solid colors.primary',
    textTransform: 'uppercase',
    letterSpacing: 0.5
  },
  summary: {
    fontSize: 10,
    lineHeight: 1.5,
    color: colors.textLight,
    textAlign: 'justify'
  },
  experienceItem: {
    marginBottom: 10
  },
  experienceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4
  },
  company: {
    fontSize: 11,
    fontWeight: 'bold',
    color: colors.primary
  },
  position: {
    fontSize: 10,
    color: colors.secondary,
    fontStyle: 'italic'
  },
  dateRange: {
    fontSize: 9,
    color: colors.textMuted,
    textAlign: 'right',
    marginTop: 1
  },
  bullet: {
    fontSize: 9,
    lineHeight: 1.5,
    color: colors.textLight,
    marginLeft: 8,
    marginBottom: 2
  },
  condensedItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
    paddingBottom: 3,
    borderBottom: '1 solid colors.border'
  },
  condensedCompany: {
    fontSize: 10,
    color: colors.textLight
  },
  condensedPosition: {
    fontSize: 9,
    color: colors.textMuted
  },
  educationItem: {
    marginBottom: 5
  },
  educationInstitution: {
    color: colors.sidebarText,
    fontSize: 9,
    fontWeight: 'bold'
  },
  educationDegree: {
    color: colors.sidebarAccent,
    fontSize: 8
  }
})

const formatDate = (dateStr) => {
  if (!dateStr) return 'Present'
  const [year, month] = dateStr.split('-')
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  return `${months[parseInt(month) - 1]} ${year}`
}

const CVDocument = ({ data }) => {
  if (!data) return null

  const { personal, summary, experience, education, skills } = data
  const summaryText = typeof summary === 'string' ? summary : (summary?.base || '')

  const detailedExperience = experience?.slice(0, 4) || []
  const condensedExperience = experience?.slice(4) || []

  const pmSkills = [
    ...(skills?.practices || []),
    ...(skills?.other || [])
  ].filter(s => !s.includes('Code') && !s.includes('Rovo') && !s.includes('Jellyfish'))

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Sidebar */}
        <View style={styles.sidebar}>
          <Image style={styles.photo} src={profileImage} />
          <Text style={styles.sidebarName}>{personal?.name || ''}</Text>
          <Text style={styles.sidebarTitle}>{personal?.title || ''}</Text>

          {/* Contact */}
          <View style={styles.sidebarSection}>
            <Text style={styles.sidebarSectionTitle}>Contact</Text>
            {personal?.location && <Text style={styles.contactText}>{personal.location}</Text>}
            {personal?.phone && <Text style={styles.contactText}>{personal.phone}</Text>}
            {personal?.email && <Text style={styles.contactText}>{personal.email}</Text>}
            {personal?.linkedin && (
              <Text style={styles.contactText}>{personal.linkedin.replace('https://www.linkedin.com/in/', 'linkedin.com/in/')}</Text>
            )}
          </View>

          {/* Core Competencies */}
          {pmSkills.length > 0 && (
            <View style={styles.sidebarSection}>
              <Text style={styles.sidebarSectionTitle}>Core Competencies</Text>
              <View style={styles.skillsList}>
                {pmSkills.slice(0, 12).map((skill, i) => (
                  <Text key={i} style={styles.skillTag}>{skill}</Text>
                ))}
              </View>
            </View>
          )}

          {/* Technical Skills */}
          {(skills?.languages?.length > 0 || skills?.frameworks?.length > 0) && (
            <View style={styles.sidebarSection}>
              <Text style={styles.sidebarSectionTitle}>Technical Background</Text>
              <View style={styles.skillsList}>
                {skills.languages?.slice(0, 4).map((skill, i) => (
                  <Text key={`lang-${i}`} style={styles.skillTag}>{skill}</Text>
                ))}
                {skills.frameworks?.slice(0, 3).map((skill, i) => (
                  <Text key={`fw-${i}`} style={styles.skillTag}>{skill}</Text>
                ))}
              </View>
            </View>
          )}

          {/* Education */}
          {education && education.length > 0 && (
            <View style={styles.sidebarSection}>
              <Text style={styles.sidebarSectionTitle}>Education</Text>
              {education.map((edu, i) => (
                <View key={i} style={styles.educationItem}>
                  <Text style={styles.educationInstitution}>{edu.institution}</Text>
                  <Text style={styles.educationDegree}>{edu.degree}</Text>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* Main Content */}
        <View style={styles.main}>
          {/* Summary */}
          {summaryText && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Professional Summary</Text>
              <Text style={styles.summary}>{summaryText}</Text>
            </View>
          )}

          {/* Detailed Experience */}
          {detailedExperience.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Professional Experience</Text>
              {detailedExperience.map((exp, i) => {
                const items = exp.bullets || exp.highlights || []
                return (
                  <View key={i} style={styles.experienceItem}>
                    <View style={styles.experienceHeader}>
                      <View>
                        <Text style={styles.company}>{exp.company}</Text>
                        <Text style={styles.position}>{exp.position}</Text>
                      </View>
                      <Text style={styles.dateRange}>{formatDate(exp.startDate)} — {formatDate(exp.endDate)}</Text>
                    </View>
                    {items.slice(0, 5).map((item, j) => (
                      <Text key={j} style={styles.bullet}>• {item}</Text>
                    ))}
                  </View>
                )
              })}
            </View>
          )}

          {/* Earlier Experience */}
          {condensedExperience.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Earlier Experience</Text>
              {condensedExperience.map((exp, i) => (
                <View key={i} style={styles.condensedItem}>
                  <View>
                    <Text style={styles.condensedCompany}>{exp.company}</Text>
                    <Text style={styles.condensedPosition}>{exp.position}</Text>
                  </View>
                  <Text style={styles.dateRange}>{formatDate(exp.startDate)} — {formatDate(exp.endDate)}</Text>
                </View>
              ))}
            </View>
          )}
        </View>
      </Page>
    </Document>
  )
}

export default CVDocument