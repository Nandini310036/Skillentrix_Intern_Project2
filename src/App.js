import React, { useState } from "react";
import "./App.css";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import SearchBar from "./components/SearchBar";
function App() {
  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState("");
  const addContact = (contact) => {
    setContacts([...contacts, contact]);
  };
  const filteredContacts = contacts.filter(
    (contact) =>
      contact.name.toLowerCase().includes(search.toLowerCase()) ||
      contact.company.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div className="App">
      <h1>React Contact Cards Manager</h1>
      <SearchBar search={search} setSearch={setSearch} />
      <ContactForm addContact={addContact} />
      <ContactList contacts={filteredContacts} />
    </div>
  );
}
export default App;