import React, { Component } from "react";
import TodoItems from "./TodoItems";

class TodoList extends Component {
  constructor(props) {
    super(props);

    this.state = {
      items: [],
      editing: false,
      editKey: null
    };

    this.addItem = this.addItem.bind(this);
    this.deleteItem = this.deleteItem.bind(this);
    this.editItem = this.editItem.bind(this);
    this.updateItem = this.updateItem.bind(this);
  }

  // Add New Todo
  addItem(e) {
    e.preventDefault();

    if (this._inputElement.value !== "") {
      const newItem = {
        text: this._inputElement.value,
        key: Date.now()
      };

      this.setState((prevState) => ({
        items: [...prevState.items, newItem]
      }));

      this._inputElement.value = "";
    }
  }

  // Delete Todo
  deleteItem(key) {
    const filteredItems = this.state.items.filter(
      (item) => item.key !== key
    );

    this.setState({
      items: filteredItems
    });
  }

  // Edit Todo
  editItem(item) {
    this._inputElement.value = item.text;

    this.setState({
      editing: true,
      editKey: item.key
    });
  }

  // Update Todo
  updateItem(e) {
    e.preventDefault();

    const updatedItems = this.state.items.map((item) => {
      if (item.key === this.state.editKey) {
        return {
          key: item.key,
          text: this._inputElement.value
        };
      }
      return item;
    });

    this.setState({
      items: updatedItems,
      editing: false,
      editKey: null
    });

    this._inputElement.value = "";
  }

  render() {
    return (
      <div className="todoListMain">

        <div className="header">

          <h2>React Todo CRUD App</h2>

          <form
            onSubmit={
              this.state.editing
                ? this.updateItem
                : this.addItem
            }
          >

            <input
              ref={(a) => (this._inputElement = a)}
              placeholder="Enter Task"
            />

            <button type="submit">
              {this.state.editing ? "Update" : "Add"}
            </button>

          </form>

          <TodoItems
            entries={this.state.items}
            delete={this.deleteItem}
            edit={this.editItem}
          />

        </div>

      </div>
    );
  }
}

export default TodoList;