import { Component } from "react";
import { nanoid } from "nanoid";
import "./App.css";
import Button from "./components/Button/Button";
import Modal from "./components/Modal/Modal";

class App extends Component {
  state = {
    isShowModal: false,
  };

  componentDidMount() {
    const saveData = window.localStorage.getItem("cards");
    if (saveData) {
      this.setState({ users: JSON.parse(saveData) });
    }
  }

  handleToggleModal = () => {
    this.setState((prev) => ({ isShowModal: !prev.isShowModal }));
  };

  handleAddUser = (newUser) => {
    this.setState((prev) => ({
      users: [...prev.users, { id: nanoid(), ...newUser }],
    }));
  };

  handleDelete = (userID) => {
    this.setState((prev) => ({
      users: prev.users.filter((user) => user.id !== userID),
    }));
  };

  render() {
    const { users, isShowModal } = this.state;
    return (
      <>
        <Button onOpen={this.handleToggleModal} />
        {isShowModal && (
          <Modal
            onClose={this.handleToggleModal}
            onAddUser={this.handleAddUser}
          />
        )}
      </>
    );
  }
}

export default App;