import { Text, View, Link } from "@react-pdf/renderer";


interface ProjectTitleProps {
  name: string;
  url?: string;
  lang?: string;
  titleStyle: any;
  linkColor?: string;
}

// Título do projeto + link ao lado. Links externos em PDF abrem em nova aba no leitor/navegador.
export function ProjectTitle({ name, url, lang = "pt", titleStyle, linkColor = "#2563eb" }: ProjectTitleProps) {
  const label = lang === "en" ? "View project" : lang === "es" ? "Ver proyecto" : "Ver projeto";
  return (
    <View style={{ flexDirection: "row", alignItems: "baseline", gap: 6 }}>
      <Text style={titleStyle}>{name}</Text>
      {url ? (
        <Link src={url} style={{ fontSize: 8, color: linkColor, textDecoration: "underline" }}>
          {label}
        </Link>
      ) : null}
    </View>
  );
}
