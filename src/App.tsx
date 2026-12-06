import Badge from "./components/Badge";
import Button from "./components/Button";
import Card from "./components/Card";
import Input from "./components/Input";
import ThemeToggle from "./components/ThemeToggle";

const sectionTitle = {
  marginTop: "var(--space-xl)",
  marginBottom: "var(--space-md)",
  fontSize: "28px",
  fontWeight: "var(--weight-heavy)",
  letterSpacing: "-0.02em",
} as const;

const row = { display: "flex", gap: "var(--space-md)", flexWrap: "wrap" } as const;

// Swatches read live token values, so they change with the theme.
const colorTokens = [
  { name: "--color-bg", label: "Background" },
  { name: "--color-surface", label: "Surface" },
  { name: "--color-text", label: "Text" },
  { name: "--color-text-muted", label: "Muted text" },
  { name: "--color-primary", label: "Primary" },
  { name: "--color-primary-soft", label: "Primary soft" },
  { name: "--color-accent", label: "Accent" },
];

function App() {
  return (
    <div style={{ fontFamily: "var(--font-main)", minHeight: "100vh" }}>
      <main
        style={{
          padding: "var(--space-lg)",
          maxWidth: "960px",
          margin: "0 auto",
          boxSizing: "border-box",
        }}
      >
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "var(--space-md)",
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: "clamp(32px, 6vw, 48px)",
              fontWeight: "var(--weight-heavy)",
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            Mirinda's Design System
          </h1>
          <ThemeToggle />
        </header>
        <p style={{ color: "var(--color-text-muted)", maxWidth: "560px", lineHeight: 1.6 }}>
          A living library of reusable components, built with React and TypeScript. Every color,
          border and shadow comes from one tokens file, in light and dark.
        </p>

        <h2 style={sectionTitle}>Color tokens</h2>
        <ul
          style={{
            ...row,
            listStyle: "none",
            margin: 0,
            padding: 0,
          }}
        >
          {colorTokens.map((token) => (
            <li key={token.name} style={{ width: "112px" }}>
              <div
                aria-hidden="true"
                style={{
                  height: "64px",
                  borderRadius: "var(--radius-sm)",
                  border: "var(--border-width) solid var(--color-border)",
                  backgroundColor: `var(${token.name})`,
                }}
              />
              <p style={{ margin: "8px 0 0 0", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-small)" }}>
                {token.label}
              </p>
              <code style={{ fontSize: "12px", color: "var(--color-text-muted)" }}>{token.name}</code>
            </li>
          ))}
        </ul>

        <h2 style={sectionTitle}>Buttons</h2>
        <div style={row}>
          <Button label="Primary Button" />
          <Button label="Secondary Button" variant="secondary" />
        </div>

        <h2 style={sectionTitle}>Cards</h2>
        <div style={row}>
          <Card
            title="Reusable"
            text="One Card component renders every card on this page, just by changing its instructions."
          />
          <Card
            title="Consistent"
            text="Every card shares the same spacing, rounded corners, and shadow from our design tokens."
          />
        </div>

        <h2 style={sectionTitle}>Inputs</h2>
        <div style={row}>
          <Input label="Email address" placeholder="you@example.com" type="email" />
          <Input label="Company" placeholder="Acme Inc." />
        </div>

        <h2 style={sectionTitle}>Badges</h2>
        <div style={{ ...row, gap: "var(--space-sm)" }}>
          <Badge label="Stable" tone="lime" />
          <Badge label="Beta" tone="violet" />
          <Badge label="New" tone="plain" />
        </div>
      </main>
    </div>
  );
}

export default App;
