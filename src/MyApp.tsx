import { Card, CardHeader, Text } from "@ui5/webcomponents-react";

export function MyApp() {
  const handleHeaderClick = () => {
    alert("Click en CardHeader");
  };
  return (
    <div>
      <Card
        header={
          <CardHeader
            titleText="Carta"
            interactive
            onClick={handleHeaderClick}
          />
        }
        style={{ width: "300px" }}
      >
        <Text style={{ padding: "var(--sapContent_Space_S)" }}>
          Este es el area de la carta
        </Text>
      </Card>
    </div>
  );
}
