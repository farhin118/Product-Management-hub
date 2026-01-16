const initialState = {
  isAuth: localStorage.getItem("auth") === "true",
  user: JSON.parse(localStorage.getItem("user") || "null")
};

export default function authReducer(state = initialState, action) {
  switch (action.type) {
    case "LOGIN_SUCCESS":
      localStorage.setItem("auth", "true");
      localStorage.setItem("user", JSON.stringify(action.payload));
      return { 
        ...state,
        isAuth: true,
        user: action.payload 
      };

    case "LOGOUT":
      localStorage.removeItem("auth");
      localStorage.removeItem("user");
      return { 
        ...state,
        isAuth: false,
        user: null 
      };

    default:
      return state;
  }
}
