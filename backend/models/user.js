class User {
  constructor({
    uid = "",
    email = "",
    firstName = "",
    lastname = "",
    username = "",
    role = "user",
    createdAt = null
  }) {
    this.uid = uid
    this.email = email
    this.firstName = firstName
    this.lastname = lastname
    this.username = username
    this.role = role
    this.createdAt = createdAt
  }

  // convert object to firestore format
  toFirestore() {
    return {
      uid: this.uid,
      email: this.email,
      firstName: this.firstName,
      lastname: this.lastname,
      username: this.username,
      role: this.role,
      createdAt: this.createdAt
    }
  }

  // convert firestore document to User object
  static fromFirestore(doc) {
    const data = doc.data()

    return new User({
      uid: data.uid,
      email: data.email,
      firstName: data.firstName,
      lastname: data.lastname,
      username: data.username,
      role: data.role,
      createdAt: data.createdAt
    })
  }
}

export default User;

