// Different way of loading dynamic

import { Suspense } from "react";
import "./App.css";
import Users from "./Users";
import Friends from "./Friends";

// promises
const fetchUsers = fetch("https://jsonplaceholder.typicode.com/users").then(
  (res) => res.json()
);

// promises
const fetchFriends = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  return res.json();
};

function fetchData() {
  const friendsPromise = fetchFriends();
  return (
    <div>
      <Suspense fallback={<h3>Loading...</h3>}>
        <Users fetchUsers={fetchUsers}></Users>
      </Suspense>

      <Suspense fallback={<h3>Friends data coming...</h3>}>
        <Friends friendsPromise={friendsPromise}></Friends>
      </Suspense>
    </div>
  );
}

export default fetchData;
