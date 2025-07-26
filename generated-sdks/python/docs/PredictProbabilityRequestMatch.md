# PredictProbabilityRequestMatch


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**home_team** | **str** | Nome squadra di casa | 
**away_team** | **str** | Nome squadra in trasferta | 
**league** | **str** | Nome del campionato | 

## Example

```python
from arbiboard_sdk.models.predict_probability_request_match import PredictProbabilityRequestMatch

# TODO update the JSON string below
json = "{}"
# create an instance of PredictProbabilityRequestMatch from a JSON string
predict_probability_request_match_instance = PredictProbabilityRequestMatch.from_json(json)
# print the JSON string representation of the object
print(PredictProbabilityRequestMatch.to_json())

# convert the object into a dict
predict_probability_request_match_dict = predict_probability_request_match_instance.to_dict()
# create an instance of PredictProbabilityRequestMatch from a dict
predict_probability_request_match_from_dict = PredictProbabilityRequestMatch.from_dict(predict_probability_request_match_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


