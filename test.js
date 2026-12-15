let person = {
  firstName: "Sam",
  lastName: "Emily",
  fullName: function () {
    return this.firstName + " " + this.lastName;
  },
};
console.log(person.fullName());
