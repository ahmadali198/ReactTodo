import React, { Component } from "react";

class TodoItems extends Component {

  render() {

    const todoEntries = this.props.entries;

    return (

      <ul className="theList">

        {todoEntries.map((item) => (

          <li key={item.key}>

            <span>{item.text}</span>

            <button
              className="editBtn"
              onClick={() => this.props.edit(item)}
            >
              Edit
            </button>

            <button
              className="deleteBtn"
              onClick={() => this.props.delete(item.key)}
            >
              Delete
            </button>

          </li>

        ))}

      </ul>

    );
  }
}

export default TodoItems;