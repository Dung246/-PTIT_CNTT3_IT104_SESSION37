import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from '@mui/material';
import React, { useEffect, useState } from 'react';

import type { Student } from './types';
import { useDispatch, useSelector } from 'react-redux';
import { addUser, updateUser } from '../../store/slices/studentSlice';

interface Props {
  open: boolean;
  initial?: Partial<Student>;
  onClose: () => void;
  onSubmit: (data: { id?: string; name: string; age: number; grade: string }) => void;
}

const StudentForm: React.FC<Props> = ({ open, initial = {}, onClose, onSubmit }) => {
  const [name, setName] = useState(initial.name ?? '');
  const [age, setAge] = useState(initial.age ?? 16);
  const [grade, setGrade] = useState(initial.grade ?? '');

  const [errors, setErrors] = useState<{ name?: string; age?: string; grade?: string }>({});

  useEffect(() => {
    setName(initial.name ?? '');
    setAge(initial.age ?? 16);
    setGrade(initial.grade ?? '');
    setErrors({});
  }, [initial, open]);

  const dispatch: any = useDispatch();
  const students = useSelector((state: any) => state.student.students);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let checkForm = false;
    const newErrors: { name?: string; age?: string; grade?: string } = {};

    if (!name.trim()) {
      newErrors.name = "Tên sinh viên không được để trống";
      checkForm = true;
    }

    const isDuplicate = students.some(
      (s: any) => s.name.trim().toLowerCase() === name.trim().toLowerCase() && s.id !== initial.id
    );
    if (isDuplicate) {
      newErrors.name = "Tên sinh viên đã tồn tại";
      checkForm = true;
      return;
    }

    if (age === null || age === undefined || age === ('' as any)) {
      newErrors.age = "Tuổi không được bỏ trống";
      checkForm = true;
    }
    if (age < 0) {
      newErrors.age = "Tuổi không được nhỏ hơn 0";
      checkForm = true;
    }

    if (!grade.trim()) {
      newErrors.grade = "Tên lớp học không được để trống";
      checkForm = true;
    }

    if (checkForm) {
      setErrors(newErrors);
      return;
    }

    const newUser: Student = {
      name: name.trim(),
      age: Number(age),
      grade: grade.trim(),
    };

    if (initial.id) {
      dispatch(updateUser({ newUser, id: initial.id }));
    } else {
      dispatch(addUser(newUser));
    }

    if (!initial.id) {
      setName('');
      setAge(16);
      setGrade('');
    }

    onClose();

    // do not close here if you want parent to decide; we'll close after onSubmit in demo
  };


  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <form onSubmit={handleSubmit}>
        <DialogTitle>{initial.id ? 'Edit Student' : 'Add Student'}</DialogTitle>
        <DialogContent className="flex flex-col gap-[15px] space-y-4 !pt-2">
          <TextField
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            fullWidth
            autoFocus
            error={!!errors.name}
            helperText={errors.name}
          />
          <TextField
            label="Age"
            type="number"
            value={age}
            onChange={(e) => setAge(Number(e.target.value))}
            fullWidth
            inputProps={{ min: 1 }}
            error={!!errors.age}
            helperText={errors.age}
          />
          <TextField
            label="Grade"
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            fullWidth
            placeholder="e.g. 10A1"
            error={!!errors.grade}
            helperText={errors.grade}
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={() => {
            setErrors({});
            onClose();
          }}>Cancel</Button>
          <Button type="submit" variant="contained" color="primary">
            {initial.id ? 'Save' : 'Add'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default StudentForm;
