import './App.css';
import { Header } from './Header';
import { UserCard } from './UserCard';
import { ItemList } from './ItemList';
import { WelcomeMessage } from './WelcomeMessage';
import React from 'react';

function App() {
  const items = [
    { id: 1, name: "React" },
    { id: 2, name: "JavaScript" },
    { id: 3, name: "CSS" },
    { id: 4, name: "HTML" }
  ];
  return (
    <React.Fragment>
      <WelcomeMessage>
        <h1>Chào mừng bạn!</h1>
        <p>Đây là khóa học React cơ bản dành cho người mới bắt đầu.</p>
      </WelcomeMessage>
      <Header title="Khóa học react W1" />
      <UserCard name="Trương Duy Đình Síp" age={30} />
      <UserCard name="Bùi Thị Phương Dung" age={30} />
      <UserCard name="Trương Duy Minh Hi" age={1} />
      <ItemList items={items} />
    </React.Fragment>
  );
}

export default App;
