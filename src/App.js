import React, { Component } from "react";

class App extends Component {

  state = {
    person: {
      name: "Aymerick",
      age: 25,
      profession: "Développeur"
    }
  };

  vieillir = () => {
    this.setState({
      person: { ...this.state.person, age: this.state.person.age + 1 }
    });
  };

  changerNom = () => {
    this.setState({
      person: { ...this.state.person, name: "Aymerick Ekouma" }
    });
  };

  render() {
    const buttonStyle = {
      padding: "10px 20px",
      marginRight: "10px",
      border: "none",
      borderRadius: "5px",
      background: "#007bff",
      color: "#fff",
      fontSize: "16px",
      cursor: "pointer",
      transition: "background 0.2s"
    };

    const buttonStyleSecondary = {
      ...buttonStyle,
      background: "#28a745"
    };

    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>Mon premier composant basé sur une classe</h1>
        <h2>Nom : {this.state.person.name}</h2>
        <h2>Âge : {this.state.person.age}</h2>
        <h2>Profession : {this.state.person.profession}</h2>
        <div style={{ marginTop: "20px" }}>
          <button
            onClick={this.vieillir}
            style={buttonStyle}
            onMouseOver={e => (e.target.style.background = "#0056b3")}
            onMouseOut={e => (e.target.style.background = "#007bff")}
          >
            Vieillir
          </button>
          <button
            onClick={this.changerNom}
            style={buttonStyleSecondary}
            onMouseOver={e => (e.target.style.background = "#1e7e34")}
            onMouseOut={e => (e.target.style.background = "#28a745")}
          >
            Changer le nom
          </button>
        </div>
      </div>
    );
  }
}

export default App;
