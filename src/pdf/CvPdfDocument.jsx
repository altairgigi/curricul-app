import { Document, Page, View, Text, StyleSheet } from "@react-pdf/renderer";
import localisation from "../data/localisation";

const THEMES = {
  blue: {
    primary: "#3b458d",
    secondary: "#4551ac",
    generalInfoBackground: "#c6e2fd",
    accent: "#29afdb",
  },
  red: {
    primary: "#8d2323",
    secondary: "#b02e2e",
    generalInfoBackground: "#fde2e2",
    accent: "#e05252",
  },
  green: {
    primary: "#1e6b43",
    secondary: "#2a8a58",
    generalInfoBackground: "#d8f3e5",
    accent: "#3bb273",
  },
  teal: {
    primary: "#165b63",
    secondary: "#1f7a85",
    generalInfoBackground: "#d5f0f2",
    accent: "#25a9b8",
  },
  navy: {
    primary: "#1b2c4e",
    secondary: "#283f6e",
    generalInfoBackground: "#dce5f5",
    accent: "#3b69b8",
  },
  burgundy: {
    primary: "#661d34",
    secondary: "#852745",
    generalInfoBackground: "#f6dfe6",
    accent: "#c44569",
  },
  amber: {
    primary: "#7a4412",
    secondary: "#9c5818",
    generalInfoBackground: "#faebd2",
    accent: "#d9821e",
  },
  gray: {
    primary: "#2c3034",
    secondary: "#495057",
    generalInfoBackground: "#e9ecef",
    accent: "#6c757d",
  },
};

const BASE_COLORS = {
  white: "#ffffff",
  black: "#212121",
};

const styles = StyleSheet.create({
  page: {
    flexDirection: "column",
    backgroundColor: BASE_COLORS.white,
    fontFamily: "Helvetica",
    fontSize: 10,
    color: BASE_COLORS.black,
    paddingTop: 0,
    paddingBottom: 0,
    paddingHorizontal: 0,
    gap: 14,
  },
  section: {
    flexDirection: "column",
    paddingHorizontal: 14,
    gap: 6,
  },
  generalInfoSection: {
    flexDirection: "column",
    gap: 6,
    paddingTop: 12,
    paddingBottom: 16,
    paddingHorizontal: 14,
  },
  name: {
    fontSize: 22,
    fontWeight: 700,
  },
  description: {
    paddingHorizontal: 6,
    textAlign: "justify",
    fontStyle: "italic",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 700,
  },
  subTitle: {
    fontSize: 12,
    fontWeight: 600,
  },
  bold: {
    fontWeight: 700,
  },
  italic: {
    fontStyle: "italic",
  },
  entry: {
    flexDirection: "column",
    gap: 2,
    marginBottom: 4,
  },
  languagesContainer: {
    flexDirection: "column",
    gap: 6,
  },
  nativeLanguagesRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 8,
    paddingBottom: 6,
  },
  languageName: {
    fontSize: 11,
    fontWeight: 600,
  },
  languageLevel: {
    fontWeight: 500,
  },
  languagesTableRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 2,
  },
  langColFirst: {
    width: "24%",
  },
  langColSkill: {
    width: "19%",
  },
  publicationEntry: {
    marginBottom: 3,
  },
  skillsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  skillBadge: {
    borderRadius: 15,
    paddingVertical: 5,
    paddingHorizontal: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  skillText: {
    fontSize: 9,
    fontWeight: 700,
    color: BASE_COLORS.black,
  },
});

export default function CvPdfDocument({ data, theme = "blue", lang = "en" }) {
  const loc = localisation[lang] ? lang : "en";
  const palette = THEMES[theme] || THEMES.blue;

  const setOngoing = (ongoing, date) => {
    if (ongoing) {
      return localisation[loc]["ongoing"];
    }
    return date;
  };

  const formatDate = (dateRaw) => {
    if (!dateRaw) {
      return "";
    }

    const [year, month, day] = dateRaw.split("-");

    if (!year || !month || !day) {
      return dateRaw;
    }

    return `${day}/${month}/${year}`;
  };

  const isValid = (value) => {
    if (value === null || value === undefined) {
      return false;
    }

    if (typeof value === "number") {
      return Number.isFinite(value);
    } else if (typeof value === "string") {
      return value.trim().length > 0;
    }

    return false;
  };

  const formatPublication = (item) => {
    const parts = [];

    switch (item.format) {
      case "book":
        if (isValid(item.title)) {
          parts.push(
            <Text key="title" style={styles.italic}>
              {item.title}
            </Text>
          );
        }
        if (isValid(item.publisher)) {
          parts.push(item.publisher);
        }
        if (isValid(item.place)) {
          parts.push(item.place);
        }
        if (isValid(item.year)) {
          parts.push(item.year);
        }
        break;

      case "chapter":
        if (isValid(item.title)) {
          parts.push(`"${item.title}"`);
        }

        if (isValid(item.author) && isValid(item.book)) {
          parts.push(
            <Text key="in-book">
              in {item.author}, <Text style={styles.italic}>{item.book}</Text>
            </Text>
          );
        } else if (isValid(item.author)) {
          parts.push(`in ${item.author}`);
        } else if (isValid(item.book)) {
          parts.push(
            <Text key="in-book">
              in <Text style={styles.italic}>{item.book}</Text>
            </Text>
          );
        }

        if (isValid(item.firstPage) && isValid(item.lastPage)) {
          parts.push(`pp. ${item.firstPage}-${item.lastPage}`);
        } else if (isValid(item.firstPage)) {
          parts.push(`pp. ${item.firstPage}`);
        } else if (isValid(item.lastPage)) {
          parts.push(`pp. ${item.lastPage}`);
        }

        if (isValid(item.publisher)) {
          parts.push(item.publisher);
        }
        if (isValid(item.place)) {
          parts.push(item.place);
        }
        if (isValid(item.year)) {
          parts.push(item.year);
        }
        break;

      case "article":
        if (isValid(item.title)) {
          parts.push(`"${item.title}"`);
        }
        if (isValid(item.journal)) {
          parts.push(
            <Text key="in-journal">
              in <Text style={styles.italic}>{item.journal}</Text>
            </Text>
          );
        }
        if (isValid(item.issue)) {
          parts.push(item.issue);
        }

        if (isValid(item.firstPage) && isValid(item.lastPage)) {
          parts.push(`pp. ${item.firstPage}-${item.lastPage}`);
        } else if (isValid(item.firstPage)) {
          parts.push(`pp. ${item.firstPage}`);
        } else if (isValid(item.lastPage)) {
          parts.push(`pp. ${item.lastPage}`);
        }

        if (isValid(item.publisher)) {
          parts.push(item.publisher);
        }
        if (isValid(item.place)) {
          parts.push(item.place);
        }
        if (isValid(item.year)) {
          parts.push(item.year);
        }
        break;
    }

    return parts;
  };

  const renderPublicationText = (item) => {
    const parts = formatPublication(item);
    return (
      <Text>
        {parts.map((element, index) => (
          <Text key={index}>
            {index > 0 ? ", " : ""}
            {element}
          </Text>
        ))}
      </Text>
    );
  };

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {data.map((section) => {
          switch (section.type) {
            case "general":
              return (
                <View
                  key={section.id}
                  style={[
                    styles.generalInfoSection,
                    { backgroundColor: palette.generalInfoBackground },
                  ]}
                >
                  <Text style={[styles.name, { color: palette.primary }]}>
                    {section.data.firstName} {section.data.lastName}
                  </Text>
                  <Text style={styles.description}>
                    {section.data.description}
                  </Text>
                  <Text style={[styles.subTitle, { color: palette.secondary }]}>
                    {localisation[loc]["contacts"]}
                  </Text>
                  <Text>
                    <Text style={styles.bold}>
                      {localisation[loc]["email"]}:{" "}
                    </Text>
                    {section.data.email}
                  </Text>
                  <Text>
                    <Text style={styles.bold}>
                      {localisation[loc]["phone"]}:{" "}
                    </Text>
                    {section.data.phone}
                  </Text>
                  <Text>
                    <Text style={styles.bold}>
                      {localisation[loc]["address"]}:{" "}
                    </Text>
                    {section.data.address}, {section.data.city}
                  </Text>
                </View>
              );

            case "education":
              if (section.data.length === 0) return null;

              return (
                <View key={section.id} style={styles.section}>
                  <Text
                    style={[styles.sectionTitle, { color: palette.primary }]}
                  >
                    {section.title}
                  </Text>

                  {section.data.map((item) => (
                    <View key={item.id} style={styles.entry} wrap={false}>
                      <Text
                        style={[styles.subTitle, { color: palette.secondary }]}
                      >
                        {item.title}
                      </Text>
                      <Text>
                        {localisation[loc]["at"]} {item.school}
                      </Text>
                      <Text style={styles.italic}>
                        {formatDate(item.dateBegin)} -{" "}
                        {setOngoing(item.ongoing, formatDate(item.dateEnd))}
                      </Text>
                      <Text>
                        {localisation[loc]["final_vote"]}: {item.grade}
                      </Text>
                    </View>
                  ))}
                </View>
              );

            case "experience":
              if (section.data.length === 0) return null;

              return (
                <View key={section.id} style={styles.section}>
                  <Text
                    style={[styles.sectionTitle, { color: palette.primary }]}
                  >
                    {section.title}
                  </Text>

                  {section.data.map((item) => (
                    <View key={item.id} style={styles.entry} wrap={false}>
                      <Text
                        style={[styles.subTitle, { color: palette.secondary }]}
                      >
                        {item.role}
                      </Text>
                      <Text>
                        {localisation[loc]["at"]} {item.company}
                      </Text>
                      <Text style={styles.italic}>
                        {formatDate(item.dateBegin)} -{" "}
                        {setOngoing(item.ongoing, formatDate(item.dateEnd))}
                      </Text>
                      <Text>{item.description}</Text>
                    </View>
                  ))}
                </View>
              );

            case "languages": {
              if (section.data.length === 0) return null;

              const nativeLanguages = section.data.filter(
                (item) => item.native
              );
              const foreignLanguages = section.data.filter(
                (item) => !item.native
              );

              return (
                <View key={section.id} style={styles.section}>
                  <Text
                    style={[styles.sectionTitle, { color: palette.primary }]}
                  >
                    {section.title}
                  </Text>

                  <View style={styles.languagesContainer}>
                    <View style={styles.nativeLanguagesRow}>
                      <Text>{localisation[loc]["native"]}</Text>
                      {nativeLanguages.map((item) => (
                        <Text
                          key={item.id}
                          style={[
                            styles.languageName,
                            { color: palette.secondary },
                          ]}
                        >
                          {item.language}
                        </Text>
                      ))}
                    </View>

                    {foreignLanguages.length > 0 && (
                      <>
                        <Text>{localisation[loc]["foreign"]}</Text>

                        <View style={styles.languagesTableRow}>
                          <Text style={styles.langColFirst}></Text>
                          <Text style={styles.langColSkill}>
                            {localisation[loc]["speaking"]}
                          </Text>
                          <Text style={styles.langColSkill}>
                            {localisation[loc]["listening"]}
                          </Text>
                          <Text style={styles.langColSkill}>
                            {localisation[loc]["writing"]}
                          </Text>
                          <Text style={styles.langColSkill}>
                            {localisation[loc]["reading"]}
                          </Text>
                        </View>

                        {foreignLanguages.map((item) => (
                          <View
                            key={item.id}
                            style={styles.languagesTableRow}
                            wrap={false}
                          >
                            <Text
                              style={[
                                styles.langColFirst,
                                styles.languageName,
                                { color: palette.secondary },
                              ]}
                            >
                              {item.language}
                            </Text>
                            <Text
                              style={[
                                styles.langColSkill,
                                styles.languageLevel,
                                { color: palette.primary },
                              ]}
                            >
                              {item.speaking || ""}
                            </Text>
                            <Text
                              style={[
                                styles.langColSkill,
                                styles.languageLevel,
                                { color: palette.primary },
                              ]}
                            >
                              {item.listening || ""}
                            </Text>
                            <Text
                              style={[
                                styles.langColSkill,
                                styles.languageLevel,
                                { color: palette.primary },
                              ]}
                            >
                              {item.writing || ""}
                            </Text>
                            <Text
                              style={[
                                styles.langColSkill,
                                styles.languageLevel,
                                { color: palette.primary },
                              ]}
                            >
                              {item.reading || ""}
                            </Text>
                          </View>
                        ))}
                      </>
                    )}
                  </View>
                </View>
              );
            }

            case "publications": {
              if (section.data.length === 0) return null;

              const publications = { books: [], chapters: [], articles: [] };

              section.data.forEach((item) => {
                switch (item.format) {
                  case "book":
                    publications.books.push(item);
                    break;
                  case "chapter":
                    publications.chapters.push(item);
                    break;
                  case "article":
                    publications.articles.push(item);
                    break;
                }
              });

              return (
                <View key={section.id} style={styles.section}>
                  <Text
                    style={[styles.sectionTitle, { color: palette.primary }]}
                  >
                    {section.title}
                  </Text>

                  {publications.books.length > 0 && (
                    <>
                      <Text
                        style={[styles.subTitle, { color: palette.secondary }]}
                      >
                        {localisation[loc]["books"]}
                      </Text>
                      {publications.books.map((item) => (
                        <View
                          key={item.id}
                          style={styles.publicationEntry}
                          wrap={false}
                        >
                          {renderPublicationText(item)}
                        </View>
                      ))}
                    </>
                  )}

                  {publications.chapters.length > 0 && (
                    <>
                      <Text
                        style={[styles.subTitle, { color: palette.secondary }]}
                      >
                        {localisation[loc]["chapters"]}
                      </Text>
                      {publications.chapters.map((item) => (
                        <View
                          key={item.id}
                          style={styles.publicationEntry}
                          wrap={false}
                        >
                          {renderPublicationText(item)}
                        </View>
                      ))}
                    </>
                  )}

                  {publications.articles.length > 0 && (
                    <>
                      <Text
                        style={[styles.subTitle, { color: palette.secondary }]}
                      >
                        {localisation[loc]["articles"]}
                      </Text>
                      {publications.articles.map((item) => (
                        <View
                          key={item.id}
                          style={styles.publicationEntry}
                          wrap={false}
                        >
                          {renderPublicationText(item)}
                        </View>
                      ))}
                    </>
                  )}
                </View>
              );
            }

            case "skills":
              if (section.data.length === 0) return null;

              return (
                <View key={section.id} style={styles.section}>
                  <Text
                    style={[styles.sectionTitle, { color: palette.primary }]}
                  >
                    {section.title}
                  </Text>

                  <View style={styles.skillsGrid}>
                    {section.data.map((item) => (
                      <View
                        key={item.id}
                        style={[
                          styles.skillBadge,
                          { backgroundColor: palette.accent },
                        ]}
                        wrap={false}
                      >
                        <Text style={styles.skillText}>{item.skill}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              );

            default:
              return null;
          }
        })}
      </Page>
    </Document>
  );
}