from sqlalchemy.orm import Session
from app.models.user import Owner, User, Asset, UserDetails, PriorBrand, BankDetail

from sqlalchemy.exc import SQLAlchemyError
from fastapi import HTTPException
import logging

logger = logging.getLogger(__name__)

def get_user_by_email(db: Session, email: str):
    return db.query(User).filter(User.email == email).first()

def get_user_by_email_or_phone(db: Session, email: str, phone: str):
    return db.query(User).filter((User.email == email) | (User.phone == phone)).first()

def create_user(db: Session, name: str, email: str, phone: str):
    user = User(name=name, email=email, phone=phone,is_verified="not_applied")
    db.add(user)
    db.commit()
    db.refresh(user)
    return user

def get_user_by_id(db: Session, user_id: int):
    return db.query(User).filter(User.id == user_id).first()

def update_verification_status(db: Session, user_id: int, status: str):
    user = db.query(User).filter(User.id == user_id).first()
    if user:
        user.is_verified = status
        db.commit()
        db.refresh(user)
    return user





# ---------------- Save UserDetails ----------------
def save_to_user_details(db: Session, user_id: int, data: dict):
    try:
        details = UserDetails(
            user_id=user_id,
            si_no=data.get("siNo"),
            firm_name=data.get("firmName"),
            reg_address=data.get("regAddress"),
            po=data.get("po"),
            ps=data.get("ps"),
            district=data.get("district"),
            state=data.get("state"),
            landmark=data.get("landmark"),
            pincode=data.get("pincode"),
            pan=data.get("pan"),
            establishment_date=data.get("establishmentDate"),
            gst=data.get("gst"),
            gst_date=data.get("gstDate"),
            telephone=data.get("telephone"),
            mobile=data.get("mobile"),
            email=data.get("email"),
            constitution=data.get("constitution"),
            app_area=data.get("appArea"),
            app_consumption=data.get("appConsumption"),
            existing_brand1=data.get("existingBrand1"),
            existing_non_branded1=data.get("existingNonBranded1"),
            existing_qty1=data.get("existingQty1"),
            existing_brand2=data.get("existingBrand2"),
            existing_non_branded2=data.get("existingNonBranded2"),
            existing_qty2=data.get("existingQty2"),
            app_sales_commitment=data.get("appSalesCommitment"),
            app_support=data.get("appSupport"),
            app_remarks=data.get("appRemarks"),
            declaration_name=data.get("declarationName"),
            declaration_place=data.get("declarationPlace"),
            declaration_date=data.get("declarationDate")
        )
        db.add(details)
        db.commit()
        db.refresh(details)
        return details
    except Exception as e:
        db.rollback()
        logger.error(f"Error saving UserDetails: {e}")
        raise HTTPException(status_code=500, detail="Failed to save user details")


# ---------------- Save Owners ----------------
def save_owners(db: Session, user_id: int, data: dict):
    owners = []
    for i in [1, 2]:  # owner1, owner2
        key_prefix = f"owner{i}"
        if data.get(f"{key_prefix}Name"):
            owner = Owner(
                user_id=user_id,
                name=data.get(f"{key_prefix}Name"),
                father_name=data.get(f"{key_prefix}FatherName"),
                address=data.get(f"{key_prefix}Address"),
                po=data.get(f"{key_prefix}PO"),
                ps=data.get(f"{key_prefix}PS"),
                district=data.get(f"{key_prefix}District"),
                state=data.get(f"{key_prefix}State"),
                landmark=data.get(f"{key_prefix}Landmark"),
                pin=data.get(f"{key_prefix}Pin"),
                pan=data.get(f"{key_prefix}Pan"),
                dob=data.get(f"{key_prefix}DOB"),
                id_number=data.get(f"{key_prefix}ID"),
                mobile=data.get(f"{key_prefix}Mobile"),
                email=data.get(f"{key_prefix}Email"),
                # optional fields
                resi=data.get(f"{key_prefix}Resi") if f"{key_prefix}Resi" in data else None
            )
            db.add(owner)
            owners.append(owner)
    db.commit()
    return owners


# ---------------- Save Assets ----------------
def save_assets(db: Session, user_id: int, data: dict):
    assets = []
    for i in [1, 2, 3]:
        key_prefix = f"asset{i}"
        if data.get(f"{key_prefix}Type"):
            asset = Asset(
                user_id=user_id,
                type=data.get(f"{key_prefix}Type"),
                location=data.get(f"{key_prefix}Location"),
                area=data.get(f"{key_prefix}Area"),
                covered=data.get(f"{key_prefix}Covered"),
                ownership=data.get(f"{key_prefix}Ownership")
            )
            db.add(asset)
            assets.append(asset)
    db.commit()
    return assets


# ---------------- Save BankDetail ----------------
def save_bank_detail(db: Session, user_id: int, data: dict):
    if not data.get("bankName"):
        return None
    bank = BankDetail(
        user_id=user_id,
        bank_name=data.get("bankName"),
        bank_branch=data.get("bankBranch"),
        bank_account=data.get("bankAccount"),
        bank_account_type=data.get("bankAccountType"),
        bank_ifsc=data.get("bankIFSC"),
        bank_signatory=data.get("bankSignatory")
    )
    db.add(bank)
    db.commit()
    db.refresh(bank)
    return bank


# ---------------- Save PriorBrands ----------------
def save_prior_brands(db: Session, user_id: int, data: dict):
    brands = []
    for i in [1, 2]:
        key_prefix = f"priorBrand{i}"
        if data.get(key_prefix):
            brand = PriorBrand(
                user_id=user_id,
                brand_name=data.get(key_prefix),
                qty1=data.get(f"priorQty{i}_1"),
                qty2=data.get(f"priorQty{i}_2"),
                remarks=data.get(f"priorRemarks{i}")
            )
            db.add(brand)
            brands.append(brand)
    db.commit()
    return brands