export default function Toast({ message }) {
  return (
    <div className={`toast-popup${message ? " show" : ""}`} role="status" aria-live="polite">
      {message}
    </div>
  );
}
