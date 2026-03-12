import React from "react";
function useCounter() {
    var [count, setCount] = React.useState(0)
    function inc() {
        setCount(() => {
            return (count + 1)
        })
    }
    function dec() {
        setCount(() => {
            return (count - 1)
        })
    }
    return { count, inc, dec }
}
export default useCounter