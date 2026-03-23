// const heading = document.createElement("h1");
// heading.innerHTML = "Hello EveryOne !!!";
// const root = document.getElementById("root");
// root.appendChild(heading);
// const heading = React.createElement("h1", {}, "Hello EveryOne !!!");
// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(heading);
// const parent = React.createElement("div", { id: "parent" }, [
//   React.createElement("div", { id: "child" }, [
//     React.createElement("h1", {}, "I'm h1 tag"),
//     React.createElement("h2", {}, "I'm h2 tag"),
//   ]),
//   React.createElement("div", { id: "child" }, [
//     React.createElement("h1", {}, "I'm h1 tag"),
//     React.createElement("h2", {}, "I'm h2 tag"),
//   ]),
// ]);
const parent = React.createElement("div", {
    id: "parent"
}, [
    React.createElement("div", {
        id: "child",
        key: "child1"
    }, [
        React.createElement("h1", {
            key: "h1-1"
        }, "I'm h1 tag"),
        React.createElement("h2", {
            key: "h2-1"
        }, "I'm h2 tag")
    ]),
    React.createElement("div", {
        id: "child",
        key: "child2"
    }, [
        React.createElement("h1", {
            key: "h1-2"
        }, "I'm h1 tag"),
        React.createElement("h2", {
            key: "h2-2"
        }, "I'm h2 tag")
    ])
]);
console.log(parent); // object
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);

//# sourceMappingURL=og.6bd02f5a.js.map
