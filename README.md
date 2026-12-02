# Reflections

### Description
The project adds, deletes and edit blog posts by one user. It dynamically adds the blog posts to the blog. Allows the user to edit the post and saves a timestamp for the edit at the back end.

### Development Process and Challenges
I made a simple sketch of the blog and put divs and forms wherever needed. Next I started off with a html, followed by the css of whichever elements were present in the static html. For the JS I started off with accessing each element and then dynamically creating new element whnever the submit button was clicked. I updated the CSS to include whichever new elemnt was bieng created. One of the challenges I faced were to include the edit tag in the blog posts already published. Another was the append all the items to the object in a way that the blog would appear the way I wanted it to. Another of of the challenges insert the blogs to localStorage so that they load whenevr the DOM is loaded. 
At the end to make the code cleaner I made functions for each task and just called the functions inside of the eventListeners.