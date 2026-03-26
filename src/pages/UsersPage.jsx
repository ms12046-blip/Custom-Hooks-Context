import React, {useContext, useMemo, useState} from "react";
import {UserContext} from "../context/UserContext";
import useDebounce from "../hooks/useDebounce";
import UserCard from "../components/UserCard/UserCard";
import "./UsersPage.css";

function UsersPage(){
  const {users, loading, error}=useContext(UserContext);
  const [search, setSearch]=useState("");
  const debouncedSearch=useDebounce(search, 500);
  const filteredUsers=useMemo(()=>{const value = debouncedSearch.trim().toLowerCase();
    if (!value){
      return users;
    }
    return users.filter((user)=>{
      const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();
      const firstName = user.firstName.toLowerCase();
      const lastName = user.lastName.toLowerCase();
      return (
        fullName.includes(value) || firstName.includes(value) ||lastName.includes(value));});}, [users, debouncedSearch]);
  if (loading){
    return <p className="users-page__message">loading</p>;}
  if (error){
    return <p className="users-page__message users-page__message--error">error: {error}</p>;}
  return(
    <div className="users-page">
      <h1 className="users-page__title">users list</h1>
      <input
        className="users-page__search"
        type="text"
        placeholder="search (first or last name)"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {users.length === 0 ? (
        <p className="users-page__message">no users found</p>) : filteredUsers.length === 0 ? (
        <p className="users-page__message">not match</p>) : (
        <div className="users-page__grid">
          {filteredUsers.map((user) => (
            <UserCard key={user.id} user={user} />))}
        </div>
      )}
    </div>
  );
}

export default UsersPage;