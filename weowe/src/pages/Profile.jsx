import { useState } from "react";
import Navbar from "../components/Navbar";

function Profile() {
  const [name, setName] = useState("Pavashini");
  const [email, setEmail] = useState("pavashini@gmail.com");
  const [image, setImage] = useState(
    "https://via.placeholder.com/150"
  );

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  return (
    <>
      <Navbar />

      <div className="profile-container">
        <div className="profile-card">

          <img
            src={image}
            alt="Profile"
            className="profile-pic"
          />

          <input
            type="file"
            onChange={handleImage}
          />

          <h2>Edit Profile</h2>

          <input
            type="text"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
          />

          <input
            type="email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <button>
            Save Changes
          </button>

        </div>
      </div>
    </>
  );
}

export default Profile;