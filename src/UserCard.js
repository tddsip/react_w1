import './App.css';
function UserCard(props) {
  return (
    <div className="user-card">
      <h2>{props.name}</h2>
      <p>Tuổi: {props.age}</p>
    </div>
  );
}

UserCard.defaultProps = {
  name: "Người dùng",
  age: 0
};

export { UserCard };