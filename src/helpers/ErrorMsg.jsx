export function ErrorMsg({ msg }) {
  return msg ? <span className="error-message">{msg}</span> : null;
}