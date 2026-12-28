import { useState } from "react";
// import styles from "./components.module.css"
import { Pagination } from "antd";
interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}
export default function Paginationn({
  page,
  totalPages,
  onChange,
}: PaginationProps) {
  const PagesList = Array.from({ length: totalPages }, (_, i) => i + 1);
  return (
    <>
      <Pagination
        current={page}
        pageSize={20}
        total={totalPages * 20}
        onChange={onChange}
      />
      {/* <div>
          {PagesList.map((dot) => (
          //   <span key={dot}>{dot}</span>
            <button key={dot} style={{ width: 50 }} onClick={() => onChange(dot)} className="pagination_dot">{dot}</button>
          ))}
        </div>
        <button></button> */}
    </>
  );
}
