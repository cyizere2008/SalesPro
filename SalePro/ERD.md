# Entity Relationship Diagram – SRMS

## Entities & Keys
- **CUSTOMER**: customerNumber (PK), firstName, lastName, telephone, address
- **PRODUCT**:  productCode (PK), productName, quantitySold, unitPrice
- **SALE**:     invoiceNumber (PK), salesDate, paymentMethod, totalAmountPaid,
                customerNumber (FK), productCode (FK), quantity

## Relationships (Crow's Foot)
- CUSTOMER **(1)** ────< **(N)** SALE   "a customer can make many sales"
- PRODUCT  **(1)** ────< **(N)** SALE   "a product can appear in many sales"

## Mermaid view
```mermaid
erDiagram
    CUSTOMER ||--o{ SALE : makes
    PRODUCT  ||--o{ SALE : "appears in"

    CUSTOMER {
      string customerNumber PK
      string firstName
      string lastName
      string telephone
      string address
    }
    PRODUCT {
      string productCode PK
      string productName
      int    quantitySold
      float  unitPrice
    }
    SALE {
      string invoiceNumber PK
      date   salesDate
      string paymentMethod
      float  totalAmountPaid
      int    quantity
      string customerNumber FK
      string productCode FK
    }
```

## ASCII view
```
+------------+        1     N        +----------+        N     1      +-----------+
|  CUSTOMER  |---------------------< |   SALE   | >---------------------|  PRODUCT  |
+------------+                       +----------+                      +-----------+
| PK customerNumber                  | PK invoiceNumber                | PK productCode
|    firstName                       |    salesDate                    |    productName
|    lastName                        |    paymentMethod                |    quantitySold
|    telephone                       |    totalAmountPaid              |    unitPrice
|    address                         |    quantity                     |
                                     | FK customerNumber               |
                                     | FK productCode                  |
```
