import { forwardRef, useRef, useImperativeHandle } from "react";

const Modal = forwardRef(function Modal({ handleDelete }, ref) {
  const modal = useRef();

  useImperativeHandle(ref, () => {
    return {
      open() {
        modal.current.showModal();
      },
      close() {
        modal.current.close();
      },
    };
  });

  return (
    <dialog
      ref={modal}
      className=" md:w-3/8 p-4 rounded bg-red-100 backdrop:bg-slate-800/80 text-pink-950
     mx-auto my-auto"
    >
      <header className=" text-3xl font-bold">Are you sure?</header>
      <h4 className="ms-6 text-xl my-3">Do you wnat to remove this place?</h4>
      <div className="button text-right me-5 flex justify-end mt-4 align-baseline">
        <form method="dialog" className=" ">
          <button className=" mx-3 cursor-pointer hover:bg-red-200 px-4 py-2 rounded hover:text-red-900">No</button>
        </form>
        <button
          onClick={handleDelete}
          className="cursor-pointer p-1 px-2 rounded bg-red-950 text-red-200"
        >
          Delete
        </button>
      </div>
    </dialog>
  );
});

export default Modal;
