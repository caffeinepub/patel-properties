import Map "mo:core/Map";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Array "mo:core/Array";
import Iter "mo:core/Iter";



actor {
  public type Unit = {
    id : Nat;
    buildingAddress : Text;
    unitNumber : Text;
    bedrooms : Nat;
    bathrooms : Float;
    description : Text;
    images : [Text];
    isAvailable : Bool;
  };

  // Persistent actors require using persistent data structures for all non-local updates
  var nextUnitId = 1;
  let units = Map.empty<Nat, Unit>();

  // Add a new unit
  public shared ({ caller }) func addUnit(
    buildingAddress : Text,
    unitNumber : Text,
    bedrooms : Nat,
    bathrooms : Float,
    description : Text,
    images : [Text],
    isAvailable : Bool,
  ) : async Nat {
    let newUnit : Unit = {
      id = nextUnitId;
      buildingAddress;
      unitNumber;
      bedrooms;
      bathrooms;
      description;
      images;
      isAvailable;
    };
    units.add(nextUnitId, newUnit);
    nextUnitId += 1;
    newUnit.id;
  };

  // Get all units
  public query ({ caller }) func getUnits() : async [Unit] {
    units.values().toArray();
  };

  // Update an existing unit
  public shared ({ caller }) func updateUnit(
    id : Nat,
    buildingAddress : Text,
    unitNumber : Text,
    bedrooms : Nat,
    bathrooms : Float,
    description : Text,
    images : [Text],
    isAvailable : Bool,
  ) : async Bool {
    switch (units.get(id)) {
      case (null) { false };
      case (?_) {
        let updatedUnit : Unit = {
          id;
          buildingAddress;
          unitNumber;
          bedrooms;
          bathrooms;
          description;
          images;
          isAvailable;
        };
        units.add(id, updatedUnit);
        true;
      };
    };
  };

  // Delete a unit
  public shared ({ caller }) func deleteUnit(id : Nat) : async Bool {
    switch (units.get(id)) {
      case (null) { false };
      case (?_) {
        units.remove(id);
        true;
      };
    };
  };
};
