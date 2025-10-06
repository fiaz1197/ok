
import { useContext, useRef, useState } from "react";
import { Button, Form, Alert } from "react-bootstrap";
import { Mycontext } from "../context/Myprovider";

const StageOne = () => {
  const textInput = useRef();
  const [error, setError] = useState([false, ""]);
  const context = useContext(Mycontext);

  const handleSubmit = (e) => {
    e.preventDefault();
    const value = textInput.current.value.trim();
    const validate = validateInput(value);

    if (validate) {
      setError([false, ""]);
      context.addPlayer(value);
      textInput.current.value = "";
    }
  };

  const validateInput = (value) => {
    if (value === "") {
      setError([true, "⚠ Please enter a name"]);
      return false;
    }
    if (value.length <= 2) {
      setError([true, "⚠ Name must be at least 3 characters"]);
      return false;
    }
    return true;
  };

  return (
    <>
      <form className="mt-4" onSubmit={handleSubmit}>
        <Form.Group>
          <Form.Control
            type="text"
            placeholder="Add Player Name"
            name="Player"
            ref={textInput}
          />
        </Form.Group>

        {/* Error message */}
        {error[0] ? <Alert variant="danger" className="mt-2">{error[1]}</Alert> : null}

        <Button className="miami mt-2" variant="primary" type="submit">
          Add Player
        </Button>

        {context.players && context.players.length > 0 ? (
          <>
            <hr />
            <div>
              <ul className="list-group">
                {context.players.map((player, idx) => (
                  <li
                    key={idx}
                    className="list-group-item d-flex justify-content-between align-items-center list-group-item-action"
                  >
                    {player}
                    <span
                      className="badge bg-danger"
                      style={{ cursor: "pointer" }}
                      onClick={() => context.removeplayer(idx)}
                    >
                      X
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="action_button mt-3">
              <Button variant="success" onClick={()=>context.next()}>NEXT</Button>
            </div>
          </>
        ) : null}
      </form>
    </>
  );
};

export default StageOne;