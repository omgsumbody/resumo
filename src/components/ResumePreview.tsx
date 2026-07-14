import React from 'react';
import { Document, Page, Text, View, StyleSheet, Font, Link } from '@react-pdf/renderer';
import type { ResumeData } from '../types/resume';

// Register fonts if needed. 
// For now, we will use the default standard fonts (Helvetica) which are built-in and 100% ATS-friendly.

const styles = StyleSheet.create({
  page: {
    padding: '12mm 15mm',
    fontFamily: 'Helvetica',
    fontSize: 11,
    lineHeight: 1.4,
    color: '#333333',
    backgroundColor: '#ffffff'
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eeeeee',
    borderBottomStyle: 'solid',
  },
  name: {
    fontSize: 32,
    fontWeight: 'bold', // Note: React-PDF supports 'bold' with built-in fonts
    color: '#2563eb',
    fontFamily: 'Helvetica-Bold',
    margin: 0,
    lineHeight: 1.1,
  },
  contactCol: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: 3,
  },
  contactItem: {
    fontSize: 10,
    color: '#555555',
  },
  bodyRow: {
    flexDirection: 'row',
    gap: 25,
  },
  mainCol: {
    flex: 2,
    paddingRight: 10,
  },
  sideCol: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 14,
    fontFamily: 'Helvetica-Bold',
    color: '#2563eb',
    marginBottom: 12,
  },
  aboutText: {
    marginBottom: 25,
  },
  expItem: {
    marginBottom: 20,
  },
  expHeader: {
    marginBottom: 8,
  },
  expCompany: {
    fontSize: 12,
    fontFamily: 'Helvetica-Bold',
    color: '#111111',
  },
  expTitle: {
    fontSize: 11,
    fontFamily: 'Helvetica-Oblique', // Italic equivalent
    color: '#555555',
  },
  expMeta: {
    fontSize: 9.5,
    color: '#666666',
    marginTop: 2,
  },
  responsibilityRow: {
    flexDirection: 'row',
    marginBottom: 6,
    paddingLeft: 5,
  },
  bullet: {
    width: 10,
    fontSize: 11,
  },
  respText: {
    flex: 1,
  },
  subItemRow: {
    flexDirection: 'row',
    marginTop: 4,
    paddingLeft: 10,
  },
  subBullet: {
    width: 10,
    fontSize: 11,
  },
  link: {
    color: '#2563eb',
    textDecoration: 'underline',
  },
  sideSection: {
    marginBottom: 25,
  },
  skillCategory: {
    marginBottom: 10,
  },
  skillLabel: {
    fontFamily: 'Helvetica-Bold',
  },
  skillList: {
    marginLeft: 5,
  },
  skillItem: {
    marginBottom: 4,
  },
  eduItem: {
    marginBottom: 15,
  },
  eduInst: {
    fontFamily: 'Helvetica-Bold',
    marginBottom: 2,
  },
  eduLoc: {
    fontFamily: 'Helvetica-Oblique',
    fontSize: 10,
    fontWeight: 'normal',
  },
  eduDeg: {
    fontFamily: 'Helvetica-Oblique',
    fontSize: 10,
  },
  eduMeta: {
    fontSize: 9.5,
    color: '#666666',
    marginBottom: 6,
  },
  eduCourseworkLabel: {
    fontSize: 10,
    marginBottom: 4,
  },
  eduCourseText: {
    fontSize: 10,
  },
  researchItem: {
    marginBottom: 12,
  },
  researchCat: {
    fontFamily: 'Helvetica-Bold',
    marginBottom: 2,
  },
  researchDesc: {
    fontSize: 10,
  }
});

interface Props {
  data: ResumeData;
}

const ResumeDocument: React.FC<Props> = ({ data }) => {
  return (
    <Document title={`${data.basics.name.replace(/\s+/g, '_')}_Resume`}>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>{data.basics.name}</Text>
          <View style={styles.contactCol}>
            <Text style={styles.contactItem}>{data.basics.email}</Text>
            <Text style={styles.contactItem}>{data.basics.location}</Text>
            <Text style={styles.contactItem}>{data.basics.phone}</Text>
          </View>
        </View>

        <View style={styles.bodyRow}>
          <View style={styles.mainCol}>
            <View style={{ marginBottom: 25 }}>
              <Text style={styles.sectionTitle}>About</Text>
              <Text>{data.about}</Text>
            </View>

            <View>
              <Text style={styles.sectionTitle}>
                Experience (9.1 Years)
              </Text>
              
              {data.experience?.map((exp) => (
                <View key={exp.id} style={styles.expItem}>
                  <View style={styles.expHeader}>
                    <Text style={styles.expCompany}>
                      {exp.company} <Text style={styles.expTitle}>{exp.title}</Text>
                    </Text>
                    <Text style={styles.expMeta}>
                      {exp.duration} • {exp.dates}
                    </Text>
                  </View>
                  
                  <View>
                    {exp.responsibilities?.map((resp) => (
                      <View key={resp.id}>
                        <View style={styles.responsibilityRow}>
                          <Text style={styles.bullet}>•</Text>
                          <Text style={styles.respText}>
                            {resp.text}
                            {resp.link ? (
                              <Link src={resp.link.url} style={styles.link}> {resp.link.text}</Link>
                            ) : ""}
                          </Text>
                        </View>
                        {resp.subItems?.map((sub, i) => (
                          <View key={i} style={styles.subItemRow}>
                            <Text style={styles.subBullet}>◦</Text>
                            <Text style={styles.respText}>{sub}</Text>
                          </View>
                        ))}
                      </View>
                    ))}
                  </View>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.sideCol}>
            <View style={styles.sideSection}>
              <Text style={styles.sectionTitle}>Portfolio</Text>
              <Link src={data.basics.portfolioUrl} style={styles.link}>{data.basics.portfolio}</Link>
            </View>

            <View style={styles.sideSection}>
              <Text style={styles.sectionTitle}>Skills</Text>
              {data.skills?.map((skill) => (
                <View key={skill.id} style={styles.skillCategory}>
                  {skill.category ? (
                    <Text>
                      <Text style={styles.skillLabel}>{skill.category} </Text>
                      {skill.items?.join(', ')}
                    </Text>
                  ) : (
                    <View style={styles.skillList}>
                      {skill.items?.map((item, i) => (
                        <View key={i} style={styles.responsibilityRow}>
                           <Text style={styles.bullet}>•</Text>
                           <Text style={styles.skillItem}>{item}</Text>
                        </View>
                      ))}
                    </View>
                  )}
                </View>
              ))}
            </View>

            <View style={styles.sideSection}>
              <Text style={styles.sectionTitle}>Education</Text>
              {data.education?.map((edu) => (
                <View key={edu.id} style={styles.eduItem}>
                  <Text style={styles.eduInst}>
                    {edu.institution} <Text style={styles.eduLoc}>{edu.location}</Text>
                  </Text>
                  <Text style={styles.eduDeg}>{edu.degree}</Text>
                  <Text style={styles.eduMeta}>{edu.dates}</Text>
                  <Text style={styles.eduCourseworkLabel}>Relevant Coursework:</Text>
                  <Text style={styles.eduCourseText}>
                    {edu.coursework?.join(', ')}
                  </Text>
                </View>
              ))}
            </View>

            <View style={styles.sideSection}>
              <Text style={styles.sectionTitle}>Research</Text>
              {data.research?.map((res) => (
                <View key={res.id} style={styles.researchItem}>
                  <Text style={styles.researchCat}>{res.category}</Text>
                  <Text style={styles.researchDesc}>{res.description}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </Page>
    </Document>
  );
};

export default ResumeDocument;
