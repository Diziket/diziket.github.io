// Generated from the design export. Page behaviour (state, timers, hover cards).
/* eslint-disable */
import { DCLogic, sendContact, contactLabel } from "./dc";

export class Component extends DCLogic {
  componentDidMount() {
    this.tick = () => this.setState({ now: Date.now() });
    this.clock = setInterval(this.tick, 30000);
    this.rm = window.matchMedia("(prefers-reduced-motion: reduce)");
  }
  componentWillUnmount() {
    clearInterval(this.clock);
    clearInterval(this.rot);
  }
  renderVals() {
    const ist = "";
    const done = this.state && this.state.sent;
    const ran = this.state && this.state.ran;
    return {
      ist,
      sendLabel: contactLabel(this.state),
      sent: (e) => sendContact(e, this),
      status: ran ? "Checking…" : "Waiting",
      badge: ran ? "Running" : "Not started",
      runCheck: (e) => {
        e.preventDefault();
        this.setState({ ran: true });
      },
    };
  }
}
