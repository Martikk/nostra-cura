export default function PrivacyLink() {
  return <a href="/privacy/" onClick={event => {
    const params = new URLSearchParams({ bottom: String(Math.max(0, Math.round(document.documentElement.scrollHeight - innerHeight - scrollY))), stream: new URLSearchParams(location.search).get("from") === "operations" ? "operations" : "", from: location.pathname, y: String(Math.round(window.scrollY)) });
    event.currentTarget.href = "/privacy/?" + params;
  }}>Privacy Policy</a>;
}
