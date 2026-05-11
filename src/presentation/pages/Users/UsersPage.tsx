// src/presentation/pages/Users/UsersPage.tsx

import { Card } from "primereact/card";
import { Avatar } from "primereact/avatar";
import { Tag } from "primereact/tag";
import { ProgressSpinner } from "primereact/progressspinner";
import { Message } from "primereact/message";
import { Paginator } from "primereact/paginator";
import { InputText } from "primereact/inputtext";
import { IconField } from "primereact/iconfield";
import { InputIcon } from "primereact/inputicon";
import { useState } from "react";
import { useDummyUsers } from "../../hooks/useDummyUsers";
import "./UsersPage.css";

export default function UsersPage() {
  const { users, loading, error, total, setSkip, limit, setLimit, searchQuery, setSearchQuery } = useDummyUsers();
  const [first, setFirst] = useState(0);
  const [searchInput, setSearchInput] = useState(searchQuery);

  const onPageChange = (e: { first: number; rows: number }) => {
    setFirst(e.first);
    setSkip(e.first);
    if (e.rows !== limit) {
      setLimit(e.rows);
    }
  };

  const onSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      setSearchQuery(searchInput);
      setFirst(0);
      setSkip(0);
    }
  };

  const getRoleSeverity = (role: string): "success" | "info" | "warning" | "danger" | "secondary" | "contrast" | null | undefined => {
    switch (role) {
      case "admin":
        return "danger";
      case "moderator":
        return "warning";
      case "user":
        return "info";
      default:
        return "secondary";
    }
  };

  if (error) {
    return (
      <div className="users-page">
        <Message 
          severity="error" 
          text={`Error: ${error}`}
          style={{ width: "100%" }}
        />
      </div>
    );
  }

  return (
    <div className="users-page">
      <div className="users-header">
        <div className="users-header-top">
          <div>
            <h1>Users</h1>
            <p className="users-count">Total users: {total}</p>
          </div>
          <div className="search-container">
            <IconField iconPosition="left">
              <InputIcon className="pi pi-search" />
              <InputText
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onKeyDown={onSearchKeyDown}
                placeholder="Search users... (Press Enter)"
                className="search-input"
              />
            </IconField>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="spinner-container">
          <ProgressSpinner />
        </div>
      ) : (
        <>
          <div className="users-grid">
            {users.map((user) => (
              <Card key={user.id} className="user-card" pt={{ content: { style: { padding: 0 } }, body: { style: { padding: 0 } } }}>
                <div className="user-card-header">
                  <Avatar 
                    image={user.image} 
                    size="xlarge" 
                    shape="circle"
                    className="user-avatar"
                  />
                  <div className="user-basic-info">
                    <h3 className="user-name">{user.fullName}</h3>
                    <p className="user-username">@{user.username}</p>
                  </div>
                  <Tag 
                    value={user.role} 
                    severity={getRoleSeverity(user.role)}
                    className="user-role-badge"
                  />
                </div>

                <div className="user-card-body">
                  <div className="user-info-section">
                    <div className="section-title">
                      <span>📧</span> Contact
                    </div>
                    <div className="contact-info">
                      <div className="contact-item">
                        <span className="contact-icon">✉️</span>
                        <span>{user.email}</span>
                      </div>
                      <div className="contact-item">
                        <span className="contact-icon">📱</span>
                        <span>{user.phone}</span>
                      </div>
                    </div>
                  </div>

                  <div className="user-info-section">
                    <div className="section-title">
                      <span>👤</span> Personal Info
                    </div>
                    <div className="info-grid">
                      <div className="info-item">
                        <span className="info-label">Age</span>
                        <span className="info-value">{user.age} years</span>
                      </div>
                      <div className="info-item">
                        <span className="info-label">Gender</span>
                        <span className="info-value">{user.gender}</span>
                      </div>
                      <div className="info-item">
                        <span className="info-label">Birthday</span>
                        <span className="info-value">{user.birthDate}</span>
                      </div>
                      <div className="info-item">
                        <span className="info-label">Blood Group</span>
                        <span className="info-value">{user.bloodGroup}</span>
                      </div>
                    </div>
                  </div>

                  <div className="user-info-section">
                    <div className="section-title">
                      <span>🏢</span> Company
                    </div>
                    <div className="company-info">
                      <div className="company-name">{user.company.name}</div>
                      <div className="company-details">
                        {user.company.title} • {user.company.department}
                      </div>
                    </div>
                  </div>

                  <div className="user-info-section">
                    <div className="section-title">
                      <span>📍</span> Address
                    </div>
                    <div className="address-info">
                      {user.address.address}, {user.address.city}, {user.address.state} {user.address.postalCode}
                    </div>
                  </div>

                  <div className="user-info-section">
                    <div className="section-title">
                      <span>🎓</span> Education
                    </div>
                    <div className="info-value">{user.university}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="paginator-container">
            <Paginator 
              first={first}
              rows={limit}
              totalRecords={total}
              onPageChange={onPageChange}
              rowsPerPageOptions={[10, 20, 30]}
            />
          </div>
        </>
      )}
    </div>
  );
}
