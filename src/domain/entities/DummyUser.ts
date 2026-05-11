// src/domain/entities/DummyUser.ts

export interface Address {
  address: string;
  city: string;
  state: string;
  stateCode: string;
  postalCode: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  country: string;
}

export interface Hair {
  color: string;
  type: string;
}

export interface Bank {
  cardExpire: string;
  cardNumber: string;
  cardType: string;
  currency: string;
  iban: string;
}

export interface Company {
  department: string;
  name: string;
  title: string;
  address: Address;
}

export interface Crypto {
  coin: string;
  wallet: string;
  network: string;
}

export interface DummyUserProps {
  id: number;
  firstName: string;
  lastName: string;
  maidenName: string;
  age: number;
  gender: string;
  email: string;
  phone: string;
  username: string;
  password: string;
  birthDate: string;
  image: string;
  bloodGroup: string;
  height: number;
  weight: number;
  eyeColor: string;
  hair: Hair;
  ip: string;
  address: Address;
  macAddress: string;
  university: string;
  bank: Bank;
  company: Company;
  ein: string;
  ssn: string;
  userAgent: string;
  crypto: Crypto;
  role: string;
}

export class DummyUser {
  public id: number;
  public firstName: string;
  public lastName: string;
  public maidenName: string;
  public age: number;
  public gender: string;
  public email: string;
  public phone: string;
  public username: string;
  public password: string;
  public birthDate: string;
  public image: string;
  public bloodGroup: string;
  public height: number;
  public weight: number;
  public eyeColor: string;
  public hair: Hair;
  public ip: string;
  public address: Address;
  public macAddress: string;
  public university: string;
  public bank: Bank;
  public company: Company;
  public ein: string;
  public ssn: string;
  public userAgent: string;
  public crypto: Crypto;
  public role: string;

  constructor(props: DummyUserProps) {
    this.id = props.id;
    this.firstName = props.firstName;
    this.lastName = props.lastName;
    this.maidenName = props.maidenName;
    this.age = props.age;
    this.gender = props.gender;
    this.email = props.email;
    this.phone = props.phone;
    this.username = props.username;
    this.password = props.password;
    this.birthDate = props.birthDate;
    this.image = props.image;
    this.bloodGroup = props.bloodGroup;
    this.height = props.height;
    this.weight = props.weight;
    this.eyeColor = props.eyeColor;
    this.hair = props.hair;
    this.ip = props.ip;
    this.address = props.address;
    this.macAddress = props.macAddress;
    this.university = props.university;
    this.bank = props.bank;
    this.company = props.company;
    this.ein = props.ein;
    this.ssn = props.ssn;
    this.userAgent = props.userAgent;
    this.crypto = props.crypto;
    this.role = props.role;
  }

  get fullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }
}
