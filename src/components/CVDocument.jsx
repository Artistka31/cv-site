import { Font } from "@react-pdf/renderer";
import {
  Page,
  Text,
  View,
  Document,
  StyleSheet,
  Image,
  Link,
} from "@react-pdf/renderer";

Font.register({
  family: "Inter",
  fonts: [
    {
      src: "/fonts/Inter-Regular.ttf",
      fontWeight: "normal",
    },
    {
      src: "/fonts/Inter-Italic.ttf",
      fontWeight: 400,
      fontStyle: "italic",
    },
    {
      src: "/fonts/Inter-SemiBold.ttf",
      fontWeight: 600,
    },
    {
      src: "/fonts/Inter-Bold.ttf",
      fontWeight: "bold",
    },
  ],
});

const styles = StyleSheet.create({
  page: {
    fontFamily: "Inter",
    fontSize: 8,
    padding: 0,
  },

  container: {
    flexDirection: "row",
    height: "100%",
  },

  /* LEFT COLUMN */
  leftColumn: {
    width: "32%",
    backgroundColor: "#0b0f19",
    color: "#ffffff",
    padding: 16,
  },
  photoWrapper: {
    marginBottom: 30,
    width: 165,
    height: 165,
    borderRadius: 82.5,
    borderWidth: 1,
    borderColor: "#4b4f60",
    backgroundColor: "#24262f",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    alignSelf: "center",
  },
  photo: {
    width: 150,
    height: 150,
    borderRadius: 75,
    objectFit: "cover",
    borderWidth: 1,
    /*    borderColor: "#4b4f60", */
  },

  leftSection: {
    marginBottom: 20,
  },

  leftTitle: {
    fontSize: 10,
    fontWeight: 600,
    marginBottom: 6,
    letterSpacing: 1,
  },

  leftText: {
    fontSize: 8,
    color: "#cccccc",
    marginBottom: 4,
  },

  /* RIGHT COLUMN */
  rightColumn: {
    width: "68%",
    padding: 16,
    borderLeft: "2px solid #f35a5a",
  },

  name: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 4,
  },

  role: {
    fontSize: 10,
    color: "#a496e1", //lilac
    marginBottom: 4,
  },

  section: {
    marginBottom: 4,
  },

  sectionTitle: {
    fontSize: 9,
    fontWeight: 600,
    marginBottom: 8,
    color: "#f35a5a",
  },

  itemTitle: {
    fontWeight: 600,
    fontSize: 8,
  },

  muted: {
    fontSize: 7,
    color: "#666",
    marginBottom: 2,
  },

  paragraph: {
    fontSize: 8,
    lineHeight: 1.5,
    marginBottom: 4,
  },

  itemText: {
    fontSize: 7,
    lineHeight: 1.35,
    marginBottom: 1,
  },
});
export default function CVDocument({ data }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.container}>
          {/* LEFT SIDEBAR */}
          <View style={styles.leftColumn}>
            <View style={styles.photoWrapper}>
              <Image
                src={window.location.origin + "/photo_1_2.jpg"}
                style={styles.photo}
              />
            </View>

            {/* ABOUT */}
            <View
              style={[
                styles.leftSection,
                { borderLeft: "2px solid #f35a5a", paddingLeft: 8 },
              ]}
            >
              {/*    <Text style={styles.leftTitle}>{data.about.title}</Text> */}
              <Text
                style={{
                  fontSize: 8,
                  fontStyle: "italic",
                  color: "#cccccc",
                  lineHeight: 1.4,
                  textAlign: "center",
                }}
              >
                {data.about.quote}
              </Text>
              {/* <Text style={styles.leftText}>{data.about.text}</Text> */}
            </View>

            {/* CONTACT */}
            <View style={styles.leftSection}>
              <Text style={styles.leftTitle}>{data.hero.contact.title}</Text>

              <Text style={styles.leftText}>{data.hero.contact.city}</Text>

              <Text style={styles.leftText}>
                Email:{" "}
                <Link
                  src="mailto:nataliviva31@gmail.com"
                  style={{ color: "#aba0df" }}
                >
                  nataliviva31@gmail.com
                </Link>
              </Text>

              <Text style={styles.leftText}>
                LinkedIn:{" "}
                <Link
                  src="https://www.linkedin.com/in/nataliia-kozlovska-73050b270/"
                  style={{ color: "#aba0df" }}
                >
                  linkedin.com/in/nataliia-kozlovska
                </Link>
              </Text>

              <Text style={styles.leftText}>
                Telegram:{" "}
                <Link
                  src="https://t.me/nat_ka_art"
                  style={{ color: "#aba0df" }}
                >
                  @nat_ka_art
                </Link>
              </Text>
              <Text style={styles.leftText}>
                CV Website:{" "}
                <Link
                  src="https://cv-site-kappa-ashen.vercel.app"
                  style={{ color: "#aba0df" }}
                >
                  Open
                </Link>
              </Text>
            </View>

            {/* SKILLS */}
            <View style={styles.leftSection}>
              <Text style={styles.leftTitle}>{data.skills.title}</Text>
              {data.skills.items.map((item, i) => (
                <View key={i}>
                  <Text style={{ fontWeight: 600, fontSize: 9 }}>
                    {item.title}
                  </Text>
                  <Text style={styles.leftText}>{item.items.join(", ")}</Text>
                </View>
              ))}
            </View>

            {/* LANGUAGES */}
            <View style={styles.leftSection}>
              <Text style={styles.leftTitle}>
                {data.additional.languages.title}
              </Text>
              {data.additional.languages.items.map((lang, i) => (
                <Text key={i} style={styles.leftText}>
                  {lang.name} — {lang.level}
                </Text>
              ))}
            </View>
          </View>

          {/* RIGHT MAIN */}
          <View style={styles.rightColumn}>
            {/* HERO */}
            <View style={styles.section}>
              <Text style={styles.name}>{data.hero.name}</Text>
              <Text style={styles.role}>{data.hero.role}</Text>

              <Text style={styles.paragraph}>{data.hero.subtitle}</Text>
            </View>

            {/* EXPERIENCE */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>{data.experience.title}</Text>

              {data.experience.items.map((item, i) => (
                <View key={i} style={{ marginBottom: 4 }}>
                  <Text
                    style={{ fontSize: 7, lineHeight: 1.3, marginBottom: 1 }}
                  >
                    {item.role}
                  </Text>
                  <Text style={styles.muted}>{item.period}</Text>

                  {Array.isArray(item.description) ? (
                    item.description.map((point, idx) => (
                      <Text key={idx} style={styles.itemText}>
                        • {point}
                      </Text>
                    ))
                  ) : (
                    <Text style={styles.itemText}>{item.description}</Text>
                  )}
                </View>
              ))}
            </View>

            {/* PROJECTS */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>{data.projects.title}</Text>
              {data.projects.items.map((project, i) => (
                <View key={i} style={{ marginBottom: 6 }}>
                  <Text style={styles.itemTitle}>{project.title}</Text>
                  {project.subtitle && (
                    <Text
                      style={{ fontSize: 7, lineHeight: 1.3, marginBottom: 1 }}
                    >
                      {project.subtitle}
                    </Text>
                  )}
                  <Text style={{ ...styles.itemText, marginBottom: 2 }}>
                    {project.description}
                  </Text>
                  {project.stack && (
                    <Text style={{ fontSize: 7, marginBottom: 2 }}>
                      {project.stack.join(" • ")}
                    </Text>
                  )}
                  <View style={{ flexDirection: "row", gap: 6 }}>
                    {project.link && (
                      <Link
                        src={project.link}
                        style={{ fontSize: 7, color: "#8B5CF6" }}
                      >
                        Live
                      </Link>
                    )}

                    {project.demo && (
                      <Link
                        src={project.demo}
                        style={{ fontSize: 7, color: "#8B5CF6" }}
                      >
                        Demo
                      </Link>
                    )}
                  </View>
                </View>
              ))}
            </View>

            {/* EDUCATION */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>{data.education.title}</Text>

              {data.education.items.map((item, i) => (
                <View key={i} style={{ marginBottom: 4 }}>
                  <Text
                    style={{ fontSize: 7, lineHeight: 1.3, marginBottom: 1 }}
                  >
                    {item.title}
                  </Text>
                  {item.subtitle && <Text>{item.subtitle}</Text>}
                  <Text style={styles.muted}>{item.period}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </Page>
    </Document>
  );
}
