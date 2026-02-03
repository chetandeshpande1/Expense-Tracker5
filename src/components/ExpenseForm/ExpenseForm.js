import React, { useEffect, useRef, useState } from "react";
import styles from "./ExpenseForm.module.css";

const ExpenseForm = ({ addExpense, updateExpense, editingExpense, cancelEdit, editingId }) => {
  const expenseTextInput = useRef();
  const expenseAmountInput = useRef();
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (editingExpense) {
      setIsEditing(true);
      expenseTextInput.current.value = editingExpense.text;
      expenseAmountInput.current.value = editingExpense.amount;
    } else {
      setIsEditing(false);
      clearInput();
    }
  }, [editingExpense]);

  const onSubmitHandler = (e) => {
    e.preventDefault();
    const expenseText = expenseTextInput.current.value;
    const expenseAmount = expenseAmountInput.current.value;
    
    if (parseInt(expenseAmount) === 0) {
      return;
    }

    const expense = {
      text: expenseText,
      amount: Number(expenseAmount),
      id: isEditing ? editingId : new Date().getTime()
    };

    if (isEditing) {
      updateExpense(editingId, expense);
    } else {
      addExpense(expense);
    }
    
    clearInput();
  };

  const clearInput = () => {
    expenseAmountInput.current.value = "";
    expenseTextInput.current.value = "";
  };

  const handleCancel = () => {
    cancelEdit();
    clearInput();
  };

  return (
    <form className={styles.form} onSubmit={onSubmitHandler}>
      <h3>{isEditing ? "Edit Transaction" : "Add new transaction"}</h3>
      <label htmlFor="expenseText">Text</label>
      <input
        id="expenseText"
        className={styles.input}
        type="text"
        placeholder="Enter text..."
        ref={expenseTextInput}
        required
      />
      <div>
        <label htmlFor="expenseAmount">Amount</label>
        <div>(negative - expense, positive - income)</div>
      </div>
      <input
        className={styles.input}
        id="expenseAmount"
        type="number"
        placeholder="Enter amount..."
        ref={expenseAmountInput}
        required
      />
      <div className={styles.buttonContainer}>
        <button className={styles.submitBtn} type="submit">
          {isEditing ? "Edit Transaction" : "Add Transaction"}
        </button>
        {isEditing && (
          <button 
            className={styles.cancelBtn} 
            type="button"
            onClick={handleCancel}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default ExpenseForm;