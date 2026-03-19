import './App.css';
function ItemList(props) {
  return (
    <div className="item-list">
      <h3>Danh sách</h3>
      <ul>
        {props.items.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
}

ItemList.defaultProps = {
  items: []
};

export { ItemList };