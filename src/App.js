import { useState, useReducer } from "react";
import ExpenseForm from "./components/ExpenseForm/ExpenseForm";
import ExpenseInfo from "./components/ExpenseInfo/ExpenseInfo";
import ExpenseList from "./components/ExpenseList/ExpenseList";
import "./App.css";

const reducer = (state, action) => {
  const { payload } = action;
  switch (action.type) {
    case "ADD_EXPENSE": {
      return {
        expenses: [payload.expense, ...state.expenses],
        editingId: null
      };
    }
    case "REMOVE_EXPENSE": {
      return {
        ...state,
        expenses: state.expenses.filter((expense) => expense.id !== payload.id),
        editingId: null
      };
    }
    case "UPDATE_EXPENSE": {
      const updatedExpenses = state.expenses.map((expense) => {
        if (expense.id === payload.id) {
          return {
            ...expense,
            text: payload.expense.text,
            amount: payload.expense.amount
          };
        }
        return expense;
      });
      return {
        expenses: updatedExpenses,
        editingId: null
      };
    }
    case "SET_EDITING_ID": {
      return {
        ...state,
        editingId: payload.id
      };
    }
    case "CANCEL_EDIT": {
      return {
        ...state,
        editingId: null
      };
    }
    default:
      return state;
  }
};

function App() {
  const [state, dispatch] = useReducer(reducer, { 
    expenses: [], 
    editingId: null 
  });

  const addExpense = (expense) => {
    dispatch({ type: "ADD_EXPENSE", payload: { expense } });
  };

  const deleteExpense = (id) => {
    dispatch({ type: "REMOVE_EXPENSE", payload: { id } });
  };

  const updateExpense = (id, expense) => {
    dispatch({ type: "UPDATE_EXPENSE", payload: { id, expense } });
  };

  const setEditingId = (id) => {
    dispatch({ type: "SET_EDITING_ID", payload: { id } });
  };

  const cancelEdit = () => {
    dispatch({ type: "CANCEL_EDIT" });
  };

  const getExpenseToEdit = () => {
    if (state.editingId) {
      return state.expenses.find(expense => expense.id === state.editingId);
    }
    return null;
  };

  return (
    <>
      <h2 className="mainHeading">Expense Tracker</h2>
      <div className="App">
        <ExpenseForm 
          addExpense={addExpense}
          updateExpense={updateExpense}
          editingExpense={getExpenseToEdit()}
          cancelEdit={cancelEdit}
          editingId={state.editingId}
        />
        <div className="expenseContainer">
          <ExpenseInfo expenses={state.expenses} />
          <ExpenseList
            expenses={state.expenses}
            deleteExpense={deleteExpense}
            setEditingId={setEditingId}
          />
        </div>
      </div>
    </>
  );
}

export default App;