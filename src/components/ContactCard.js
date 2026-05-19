import React from "react";
function ContactCard({ contact }) {
  return (
    <div className="card">
      <img src={contact.image ||"https://via.placeholder.com/120"}
        alt={contact.name} className="avatar" />
      <h2>{contact.name}</h2>
      <h4>{contact.company}</h4>
      <p>{contact.email}</p>
      <p>{contact.phone}</p>
      <p>{contact.bio}</p>
    </div>
  );
}
export default ContactCard;