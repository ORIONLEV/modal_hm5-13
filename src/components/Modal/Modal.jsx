import { Component } from "react";
import style from "./Modal.module.css";

const modal = document.getElementById("root-modal");

class Modal extends Component {


  componentDidMount() {
    window.addEventListener("keydown", this.handleEscCloseModal);
  }

  componentWillUnmount() {
    window.removeEventListener("keydown", this.handleEscCloseModal);
  }

  handleEscCloseModal = (evt) => {
    if (evt.code === "Escape") {
      this.props.onClose();
    }
  };

    handleBackdropClose = (evt) => {
    if (evt.target === evt.currentTarget) {
      this.props.onClose();
    }
  };

  render() {
     const { onClose } = this.props;

    return(
        <>
      <div className={style.backdrop} onClick={this.handleBackdropClose}> 
        <div className={style.modal}>
            <button onClick={onClose} className={style.close} type="button">
             X
            </button>
            <p className={style.p}>My homework (●'◡'●)</p>
        
        </div>
      </div>
        </>
    )
  }
}

export default Modal;