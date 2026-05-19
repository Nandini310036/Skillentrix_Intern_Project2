import React, { useState } from "react";
function ContactForm({ addContact }) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [bio, setBio] = useState("");
  const [image, setImage] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    const newContact = {name,company,email,phone,bio,image,};
    addContact(newContact);
    setName("");
    setCompany("");
    setEmail("");
    setPhone("");
    setBio("");
    setImage("");
  };
  return (
    <form onSubmit={handleSubmit}>
      <input type="text"placeholder="Full Name"value={name}
      onChange={(e) => setName(e.target.value)}required/>
      <input type="text" placeholder="Company / Job Title"value={company}
        onChange={(e) => setCompany(e.target.value)}required/>
      <input type="email" placeholder="Email" value={email}
     onChange={(e) => setEmail(e.target.value)}required/>
      <input type="text"placeholder="Phone Number"value={phone}
      onChange={(e) => setPhone(e.target.value)}required/>
      <textarea placeholder="Short Bio / Description"value={bio}
      onChange={(e) => setBio(e.target.value)}></textarea>
      <input type="text"placeholder="Avatar Image URL"value={image}
      onChange={(e) => setImage(e.target.value)}/>
      <button type="submit">Add Contact</button>
    </form>
  );
}
export default ContactForm;