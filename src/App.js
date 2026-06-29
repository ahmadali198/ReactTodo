import React, { Component } from "react";
import TodoItems from "./TodoItems";
import "./App.css";

class App extends Component {
  state = {
    items: [],
    currentItem: {
      text: "",
      key: "",
    },
    editKey: null,
  };

  handleInput = (e) => {
    this.setState({
      currentItem: {
        text: e.target.value,
        key: Date.now(),
      },
    });
  };

  addItem = (e) => {
    e.preventDefault();

    const newItem = this.state.currentItem;

    if (newItem.text !== "") {
      this.setState({
        items: [...this.state.items, newItem],
        currentItem: {
          text: "",
          key: "",
        },
      });
    }
  };

  deleteTask = (key) => {
    const filtered = this.state.items.filter(
      (item) => item.key !== key
    );

    this.setState({
      items: filtered,
    });
  };

  editTask = (key) => {
    const item = this.state.items.find((x) => x.key === key);

    this.setState({
      currentItem: item,
      editKey: key,
    });
  };

  updateItem = (e) => {
    e.preventDefault();

    const updated = this.state.items.map((item) =>
      item.key === this.state.editKey
        ? this.state.currentItem
        : item
    );

    this.setState({
      items: updated,
      currentItem: {
        text: "",
        key: "",
      },
      editKey: null,
    });
  };

  render() {
    return (
      <div className="container">
        <h1>Todo CRUD App</h1>

        <form
          onSubmit={
            this.state.editKey
              ? this.updateItem
              : this.addItem
          }
        >
          <input
            type="text"
            placeholder="Enter Todo"
            value={this.state.currentItem.text}
            onChange={this.handleInput}
          />

          <button type="submit">
            {this.state.editKey ? "Update" : "Add"}
          </button>
        </form>

        <TodoItems
          entries={this.state.items}
          deleteTask={this.deleteTask}
          editTask={this.editTask}
        />
      </div>
    );
  }
}

export default App;