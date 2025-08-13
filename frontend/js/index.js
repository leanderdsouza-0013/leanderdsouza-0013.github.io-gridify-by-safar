angular.module("gridifyApp", [])
  .controller("GridController", function($scope) {

    // Default grid settings
    $scope.gridTemplateColumns = "1fr 1fr 1fr";
    $scope.gridTemplateRows = "auto auto";
    $scope.gridGap = "10px";
    $scope.justifyItems = "stretch";
    $scope.alignItems = "stretch";
    $scope.itemCount = 6;

    // Initialize items
    $scope.items = new Array($scope.itemCount);

    // Watch for itemCount change and update items array
    $scope.$watch('itemCount', function(newVal) {
      $scope.items = new Array(parseInt(newVal) || 0);
    });

    // Preset layouts
    $scope.loadPreset = function(name) {
      if (name === 'twoCol') {
        $scope.gridTemplateColumns = "1fr 1fr";
        $scope.gridTemplateRows = "auto auto";
        $scope.gridGap = "10px";
        $scope.itemCount = 4;
      }
      if (name === 'threeCol') {
        $scope.gridTemplateColumns = "1fr 1fr 1fr";
        $scope.gridTemplateRows = "auto auto auto";
        $scope.gridGap = "10px";
        $scope.itemCount = 6;
      }
      if (name === 'fourCol') {
        $scope.gridTemplateColumns = "1fr 1fr 1fr 1fr";
        $scope.gridTemplateRows = "auto auto";
        $scope.gridGap = "8px";
        $scope.itemCount = 8;
      }
    };

  });

