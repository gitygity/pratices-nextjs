'use client'
import Modal from '@/components/modal/Modal';
import { useState } from 'react';

type Props = {
  
};

function ModalPage({}: Props) {
    const [isOpen, setIsOpen] = useState(false)
  return (
    <div>
      <button onClick={()=>setIsOpen(true)}>OPEN MODAL</button>
      {isOpen &&  <Modal onClose={()=>setIsOpen(false)}><div>this is modal</div>
      <button onClick={()=>setIsOpen(false)}>close MODAL</button>
      </Modal>}
    </div>
  );

};

export default ModalPage;
