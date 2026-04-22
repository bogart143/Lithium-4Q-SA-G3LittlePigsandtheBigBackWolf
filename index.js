function validateForm() {
    let user = document.forms["user-form"]["user"].value;
    document.forms["user-form"]["user"].value = user.trim();
    if (user.trim() == "") {
        alert("Name is empty!");
        return false;
    }

    return true;
}