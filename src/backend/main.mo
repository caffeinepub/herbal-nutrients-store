import Text "mo:core/Text";
import List "mo:core/List";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";

actor {
  public type Product = {
    id : Nat;
    name : Text;
    description : Text;
    benefits : [Text];
    price : Float;
    category : Text;
    unit : Text;
    inStock : Bool;
  };

  public type Inquiry = {
    storeName : Text;
    phone : Text;
    email : Text;
    message : Text;
  };

  let products = Map.fromArray<Nat, Product>( // Explicit type arguments
    [(0 : Nat, {
      id = 0;
      name = "Isabgol (Psyllium Husk)";
      description = "Natural fiber supplement for digestive health.";
      benefits = [
        "Promotes regular bowel movements",
        "Helps maintain healthy cholesterol",
        "Supports gut health",
      ];
      price = 5.99;
      category = "Digestive Health";
      unit = "100g";
      inStock = true;
    }), (1, {
      id = 1;
      name = "Mulethi (Licorice Root)";
      description = "Herbal remedy for throat and respiratory health.";
      benefits = [
        "Soothes sore throat",
        "Supports respiratory system",
        "Promotes digestive health",
      ];
      price = 3.99;
      category = "Respiratory Health";
      unit = "50g";
      inStock = true;
    }), (2, {
      id = 2;
      name = "Ashwagandha";
      description = "Adaptogenic herb for stress relief and vitality.";
      benefits = [
        "Reduces stress and anxiety",
        "Improves energy levels",
        "Supports immune function",
      ];
      price = 7.49;
      category = "Stress Relief";
      unit = "60 capsules";
      inStock = true;
    }), (3, {
      id = 3;
      name = "Giloy";
      description = "Herbal supplement for immune support.";
      benefits = [
        "Strengthens immune system",
        "Detoxifies the body",
        "Supports overall well-being",
      ];
      price = 6.99;
      category = "Immune Support";
      unit = "100g";
      inStock = true;
    }), (4, {
      id = 4;
      name = "Safed Tulsi";
      description = "Holy basil variety for respiratory health.";
      benefits = [
        "Boosts immunity",
        "Relieves cold and cough",
        "Promotes respiratory health",
      ];
      price = 4.49;
      category = "Respiratory Health";
      unit = "50g";
      inStock = true;
    }), (5, {
      id = 5;
      name = "Shatavari";
      description = "Herbal supplement for women's health.";
      benefits = [
        "Supports hormonal balance",
        "Promotes reproductive health",
        "Boosts immunity",
      ];
      price = 8.99;
      category = "Women's Health";
      unit = "100g";
      inStock = true;
    }), (6, {
      id = 6;
      name = "Triphala";
      description = "Ayurvedic blend for digestive and detox support.";
      benefits = [
        "Improves digestion",
        "Detoxifies the body",
        "Supports eye health",
      ];
      price = 6.49;
      category = "Digestive Health";
      unit = "100g";
      inStock = true;
    }), (7, {
      id = 7;
      name = "Neem Powder";
      description = "Herbal powder for skin and oral health.";
      benefits = [
        "Promotes healthy skin",
        "Supports oral hygiene",
        "Detoxifies the body",
      ];
      price = 3.99;
      category = "Skin Health";
      unit = "100g";
      inStock = true;
    })]
  );

  let inquiries = List.empty<Inquiry>();

  public query ({ caller }) func getAllProducts() : async [Product] {
    products.values().toArray();
  };

  public query ({ caller }) func getProductById(id : Nat) : async ?Product {
    products.get(id);
  };

  public shared ({ caller }) func addProduct(product : Product) : async () {
    if (products.containsKey(product.id)) {
      Runtime.trap("Product with this ID already exists");
    };
    products.add(product.id, product);
  };

  public shared ({ caller }) func updateProduct(id : Nat, updatedProduct : Product) : async () {
    if (not products.containsKey(id)) {
      Runtime.trap("Product not found");
    };
    products.add(id, updatedProduct);
  };

  public shared ({ caller }) func removeProduct(id : Nat) : async () {
    if (not products.containsKey(id)) {
      Runtime.trap("Product not found");
    };
    products.remove(id);
  };

  public query ({ caller }) func getAllInquiries() : async [Inquiry] {
    inquiries.toArray();
  };

  public shared ({ caller }) func submitInquiry(storeName : Text, phone : Text, email : Text, message : Text) : async () {
    let inquiry : Inquiry = {
      storeName;
      phone;
      email;
      message;
    };
    inquiries.add(inquiry);
  };
};
