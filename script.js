//your JS code here. If required.
let n=0;
let items = document.querySelectorAll("li");
items.forEach((item) => {
	n++;
	if(item.id == "level"){
		alert(`The level of the element is: ${n}`);
	}
});