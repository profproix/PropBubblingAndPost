# ReactForms

## Learning

- **Differentiate** between controlled and uncontrolled forms in React by comparing how they manage input state.
- **Construct** a controlled form in React that manages form inputs through component state.
- **Apply** client-side validation techniques to ensure form data meets specified requirements before submission.
- **Transmit** validated form data to a backend by **executing** a POST request.

## Prop bubbling

Components can only pass **props downward**.  
If we need data to travel **back up** the component tree to a parent, we use **prop bubbling**.

In prop bubbling, we:

- **Pass a function down** to a child component as a prop.
- **Trigger that function** inside the child, passing the data that should move upward as the function’s argument.

When the function runs, it executes in the **parent component’s scope**, now with the child’s data.

Think of the function like a boat: the parent sends it downstream, the child loads it with data, and when it’s called, the boat travels back upstream carrying that data to the parent.

![A React component diagram showing data flow: App at the top holds the restaurant state, passing it down to both the Container and three Presentational components. The Form component is on the side, not yet sending data upward.](./assets/Componets.jpg)
![The same diagram with a red “no entry” icon from the Form to the App, illustrating that props only flow downward and data cannot travel directly upward from the Form to the App.](./assets/Componetspt2.jpg)
![The diagram now shows a yellow highlighted function updateData() inside both the App and Form components, with an arrow from Form to App, demonstrating that a callback function can be passed down as a prop to allow the Form to send data back up.](./assets/Componetspt3.jpg)
![The diagram highlights the function call updateData(formData) from Form to App with a purple arrow, explaining that when the function is called the form data travels back up to the App component so the App can update its state.](./assets/Componetspt4.jpg)
![The final diagram shows purple arrows from App down through Container to the Presentational components, explaining that when App updates its state it triggers a re-render and the updated state is passed down through the component tree.The diagram highlights the function call updateData(formData) from Form to App with a purple arrow, explaining that when the function is called the form data travels back up to the App component so the App can update its state.](./assets/Componetspt5.jpg)

## Post Reqeusts

POST requests are HTTP requests that send data to a server in the **body** of the request.  
The server parses the data and can then add it to a database (something we’ll explore in the coming weeks).

A POST request can be made with the **`fetch`** function, but there are some important key differences:

- The **reqeust object** passed to `fetch` as the second parameter contains several keys. For our purposes, we only need **`method`** for the HTTP method, **`headers`** tells the server what kind of data we are sending, and **`body`** for the data itself.
- The **`body`** key is where the data goes. We must convert the data into lightweight **JSON** so it can travel over the network, think of it like putting our data in an envelope. Use **`JSON.stringify()`** to do this.

```
const res = await fetch("https://something.com/post", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ email: "example@gmail.com" }),
});

```

## Lab Deliverables

0. Run server

- Open a second terminal.
- In that terminal, run `cd api` to move into the **api** folder.
- Enter `npm run server` to start the server.
- Visit [http://localhost:3000/restaurants](http://localhost:3000/restaurants) in your browser to confirm it’s running.

- Navigate into your project folder: cd usestate
- Install dependencies: npm install
- Start the development server: npm run dev
- Open your browser and go to http://localhost:5173/ to view your app

1. Pass down a function through props.

- In App, create a function called updateRestaurants that takes a restaurant as a parameter for now just console.log restaurant.
- Pass the updateRestaurants function as a prop to the AddRestaurant component.

<details>
  <summary>Click Here to view solution</summary>

```

const updateRestaurants = (restaurant) => {
console.log(restaurant)
}

return (

<div className="App">
<AddRestaurant updateRestaurants={updateRestaurants}/>
<RestaurantsContainer  restaurants={restaurantState}/>
</div>
);

```

</details>

2. Passing Data up to App

- In AddRestaurant, create a function called handleSubmit that takes the event as a parameter.

- At the top of the function, add event.preventDefault() to prevent the default form submission behavior.
- Call the updateRestaurants function from props, passing it the formData.
- Test your code by submitting a new restaurant and check the console to assure the data is being sent back to app

<details>
  <summary>Click Here to view solution</summary>

```

const handleSubmit = (e) => {
e.preventDefault();
updateRestaurants(formData)
};

```

</details>

3. Set state.

- Calls setRestaurants in updateRestaurants.
- Use the spread operator to pass setRestaurants the current list of restaurants and the new restaurant like this: setRestaurants([...restaurants, restaurant]).
- Submit the form to confirm it's working

<details>
  <summary>Click Here to view solution</summary>

```

const updateRestaurants = (restaurant) => {
console.log(restaurant)
setRestaurants([...restaurantState,restaurant])
}

```

</details>

4. Make a Post request

- Refactor the updateRestaurants, call `fetch` with two arguments:  
  • The URL: `http://localhost:3000/restaurants`  
  • An options object as the second argument that includes:  
   – `method: "POST"` to tell the server you’re sending new data.  
   – `headers: { "Content-Type": "application/json" }` to let the server know the request body is JSON.  
   – `body: JSON.stringify(restaurant)` to convert the JavaScript object into a JSON string.

- After the request finishes, check `res.ok`.  
  • If it is true, update the state with the new restaurant.  
  • If it is false, log an error message with the HTTP status.- Add a post request to update Restaurants to
- Refresh the page. If the data was sent to the server and added correctly, the new restaurant will persist until the server is restarted.

<details>
  <summary>Click Here to view solution</summary>

```
const updateRestaurants = async (restaurant) => {
  const res =  await fetch("http://localhost:3000/restaurants", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(restaurant),
  });
  if(res.ok){
    setRestaurants([...restaurantState,restaurant])
  } else {
    console.error("Error:", res.status);
  }
}
```

</details>

## Submission Instructions

1. Push your code to GitHub.
2. Submit the link to your GitHub repository URL.
