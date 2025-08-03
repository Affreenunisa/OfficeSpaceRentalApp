import React, { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = { counter: 0 };

    // Bind handlers if using regular functions, or use arrow functions to auto-bind
    this.handleDecrement = this.handleDecrement.bind(this);
    this.handleIncrement = this.handleIncrement.bind(this);
    this.sayHello = this.sayHello.bind(this);
  }

  // Method to increment counter (demonstrates 'this')
  handleIncrement(event) {
    // Access SyntheticEvent properties
    console.log("Event Type:", event.type); // Will log "click"
    this.setState(
      (prevState) => ({ counter: prevState.counter + 1 }),
      () => {
        // After state updated, greet user
        this.sayHello("Incremented! Value is now " + this.state.counter);
      }
    );
  }

  // Method to say hello with a static message
  sayHello(msg) {
    alert("Hello! " + msg);
  }

  // Method to decrement counter
  handleDecrement() {
    this.setState((prevState) => ({ counter: prevState.counter - 1 }));
  }

  render() {
    return (
      <div style={{ maxWidth: "350px", margin: "60px auto", background: "#fff", borderRadius: "10px", padding: "32px", textAlign: "center", boxShadow: "0 6px 32px #d9e9fa"}}>
        <h2>React Event Handling Example</h2>
        <div>
          <strong>Counter Value:</strong>
          <div style={{ fontSize: "2rem", margin: "18px", color: "#243f63" }}>{this.state.counter}</div>
        </div>
        <button
          onClick={this.handleIncrement}
          style={{
            background: "#2b8a3e",
            color: "white",
            border: "none",
            borderRadius: "6px",
            padding: "10px 18px",
            fontSize: "1rem",
            marginRight: "12px",
            cursor: "pointer",
          }}
        >
          Increment
        </button>
        <button
          onClick={this.handleDecrement}
          style={{
            background: "#ba1b1b",
            color: "white",
            border: "none",
            borderRadius: "6px",
            padding: "10px 18px",
            fontSize: "1rem",
            cursor: "pointer",
          }}
        >
          Decrement
        </button>
      </div>
    );
  }
}

export default App;
