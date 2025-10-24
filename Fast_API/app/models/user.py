from sqlalchemy import Column, Integer, String, Boolean, Date, Text, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base


# -------------------- User Table --------------------
class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(50))
    email = Column(String(100), unique=True, index=True)
    phone = Column(String(20), unique=True, index=True)
    is_verified = Column(String(20), default="not_applied")

    # One-to-one relationship with user_details
    details = relationship("UserDetails", back_populates="user", uselist=False, cascade="all, delete-orphan")


# -------------------- User Details Table --------------------
class UserDetails(Base):
    __tablename__ = "user_details"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)

    si_no = Column(String(50))
    firm_name = Column(String(255))
    reg_address = Column(Text)
    po = Column(String(100))
    ps = Column(String(100))
    district = Column(String(100))
    state = Column(String(100))
    landmark = Column(String(255))
    pincode = Column(String(10))
    pan = Column(String(20))
    establishment_date = Column(Date)
    gst = Column(String(30))
    gst_date = Column(Date)
    telephone = Column(String(20))
    mobile = Column(String(20))
    email = Column(String(100))
    constitution = Column(String(100))

    app_area = Column(String(100))
    app_consumption = Column(String(100))
    existing_brand1 = Column(String(100))
    existing_non_branded1 = Column(String(100))
    existing_qty1 = Column(String(50))
    existing_brand2 = Column(String(100))
    existing_non_branded2 = Column(String(100))
    existing_qty2 = Column(String(50))
    app_sales_commitment = Column(Text)
    app_support = Column(Text)
    app_remarks = Column(Text)
    declaration_name = Column(String(100))
    declaration_place = Column(String(100))
    declaration_date = Column(Date)

    # Relationships
    user = relationship("User", back_populates="details")

    owners = relationship("Owner", back_populates="user_details", cascade="all, delete-orphan")
    assets = relationship("Asset", back_populates="user_details", cascade="all, delete-orphan")
    bank_details = relationship("BankDetail", back_populates="user_details", cascade="all, delete-orphan")
    prior_brands = relationship("PriorBrand", back_populates="user_details", cascade="all, delete-orphan")


# -------------------- Owner Table --------------------
class Owner(Base):
    __tablename__ = "owners"

    id = Column(Integer, primary_key=True)
    user_details_id = Column(Integer, ForeignKey("user_details.id", ondelete="CASCADE"), nullable=False)

    name = Column(String(100))
    father_name = Column(String(100))
    address = Column(Text)
    po = Column(String(100))
    ps = Column(String(100))
    district = Column(String(100))
    state = Column(String(100))
    landmark = Column(String(255))
    pin = Column(String(10))
    pan = Column(String(20))
    dob = Column(Date)
    id_number = Column(String(50))
    mobile = Column(String(20))
    email = Column(String(100))

    user_details = relationship("UserDetails", back_populates="owners")


# -------------------- Asset Table --------------------
class Asset(Base):
    __tablename__ = "assets"

    id = Column(Integer, primary_key=True)
    user_details_id = Column(Integer, ForeignKey("user_details.id", ondelete="CASCADE"), nullable=False)

    type = Column(String(100))
    location = Column(String(255))
    area = Column(String(50))
    covered = Column(String(50))
    ownership = Column(String(100))

    user_details = relationship("UserDetails", back_populates="assets")


# -------------------- Bank Details Table --------------------
class BankDetail(Base):
    __tablename__ = "bank_details"

    id = Column(Integer, primary_key=True)
    user_details_id = Column(Integer, ForeignKey("user_details.id", ondelete="CASCADE"), nullable=False)

    bank_name = Column(String(100))
    bank_branch = Column(String(100))
    bank_account = Column(String(50))
    bank_account_type = Column(String(50))
    bank_ifsc = Column(String(20))
    bank_signatory = Column(String(100))

    user_details = relationship("UserDetails", back_populates="bank_details")


# -------------------- Prior Brands Table --------------------
class PriorBrand(Base):
    __tablename__ = "prior_brands"

    id = Column(Integer, primary_key=True)
    user_details_id = Column(Integer, ForeignKey("user_details.id", ondelete="CASCADE"), nullable=False)

    brand_name = Column(String(100))
    qty1 = Column(String(50))
    qty2 = Column(String(50))
    remarks = Column(Text)

    user_details = relationship("UserDetails", back_populates="prior_brands")
