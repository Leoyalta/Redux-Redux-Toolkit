import { createAction } from "@reduxjs/toolkit";

export const setStatusFilter = createAction("filters/setStatusFilter");

export default function filtersReducer(
  state = {
    status: "all",
  },
  action
) {
  switch (action.type) {
    case "filters/setStatusFilter":
      return {
        status: action.payload,
      };

    default:
      return state;
  }
}
