import React from 'react'
import '../css/Modal.css'

const Modal = ({
  show,
  onClose,
  onConfirm,
  confirmationText,
  setConfirmationText
}) => {
  if (!show) return null

  return (
    <div className='modal-overlay'>
      <div className='modal'>
        <h3>Are you sure?</h3>
        <p>
          Type <b>DELETE</b> below to confirm account deletion.
        </p>
        <input
          type='text'
          value={confirmationText}
          onChange={e => setConfirmationText(e.target.value)}
          placeholder='Type DELETE to confirm'
        />
        <div className='modal-actions'>
          <button className='cancel-btn' onClick={onClose}>
            Cancel
          </button>
          <button className='del-btn' onClick={onConfirm}>
            Confirm Delete
          </button>
        </div>
      </div>
    </div>
  )
}

export default Modal
