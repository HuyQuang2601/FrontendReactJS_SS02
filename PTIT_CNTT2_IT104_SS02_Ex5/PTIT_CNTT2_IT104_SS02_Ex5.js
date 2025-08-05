let phoneBooks = [];

function addContact(name, phone, email) {
  const contact = {
    name: name,
    phone: phone,
    email: email
  };
  phoneBooks.push(contact);
  console.log(`Đã thêm liên hệ: ${name}`);
}

function displayContact() {
  if (phoneBooks.length === 0) {
    console.log("Danh bạ trống.");
    return;
  }

  console.log("Danh bạ điện thoại:");
  phoneBooks.forEach((contact, index) => {
    console.log(`\nLiên hệ #${index + 1}`);
    console.log(`Tên: ${contact.name}`);
    console.log(`SĐT: ${contact.phone}`);
    console.log(`Email: ${contact.email}`);
  });
}

addContact("Nguyễn Văn A", "0123456789", "a@gmail.com");
addContact("Trần Thị B", "0987654321", "b@gmail.com");

displayContact();
